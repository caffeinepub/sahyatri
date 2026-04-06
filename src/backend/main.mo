import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import UserApproval "user-approval/approval";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let approvalState = UserApproval.initState(accessControlState);

  // ---------------------------------------------------------------------------
  // DATA DEFINITIONS
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // User data
  // ---------------------------------------------------------------------------
  type Profile = {
    principal : Principal;
    name : Text;
    bio : Text;
    phone : Text;
    upiId : Text;
    verified : Bool;
    profilePhoto : ?Storage.ExternalBlob;
  };

  module ProfileFinder {
    public func compare(a : Profile, b : Profile) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Trip = {
    id : Nat;
    owner : Principal;
    origin : Text;
    destination : Text;
    startDate : Time.Time;
    endDate : Time.Time;
    seats : Nat;
    payment : PaymentPreference;
    amount : ?Nat;
    vehicle : VehicleType;
    description : Text;
    open : Bool;
  };

  type PaymentPreference = {
    #fuelSplit;
    #fixedContribution;
    #free;
  };

  type VehicleType = {
    #car;
    #bike;
    #suv;
    #van;
    #other : Text;
  };

  module TripFinder {
    public func compare(a : Trip, b : Trip) : Order.Order {
      if (a.startDate > b.startDate) {
        #greater;
      } else if (a.startDate < b.startDate) {
        #less;
      } else {
        #equal;
      };
    };
  };

  type TripJoinRequest = {
    id : Nat;
    tripId : Nat;
    applicant : Principal;
    message : Text;
    approved : Bool;
  };

  type Review = {
    from : Principal;
    to : Principal;
    rating : Nat; // 1-5 stars
    comment : Text;
  };

  type FoodSuggestion = {
    route : Text;
    name : Text;
    description : Text;
    coordinates : (Float, Float);
    type_ : { #restaurant; #cafe; #streetFood };
    rating : Float;
    icon : Text;
  };

  type TripMember = {
    profile : Profile;
    status : UserApproval.ApprovalStatus;
  };

  // ---------------------------------------------------------------------------
  // Storage
  // ---------------------------------------------------------------------------
  var nextTripId = 1;
  var nextRequestId = 1;

  let profiles = Map.empty<Principal, Profile>();
  let trips = Map.empty<Nat, Trip>();
  let tripRequests = Map.empty<Nat, TripJoinRequest>();
  let reviews = List.empty<Review>();

  // ---------------------------------------------------------------------------
  // Static data
  // ---------------------------------------------------------------------------
  let foodSuggestions = List.fromArray<FoodSuggestion>([
    {
      route = "Chandigarh-Delhi";
      name = "Pahalwan Dhaba";
      description = "Famous for parathas and chai by the highway.";
      coordinates = (30.7333, 76.7794);
      type_ = #restaurant;
      rating = 4.5;
      icon = "🌮";
    },
    {
      route = "Mumbai-Pune";
      name = "Shree Dutt Snacks";
      description = "Vada pav and misal pav specialties.";
      coordinates = (19.076, 72.8777);
      type_ = #streetFood;
      rating = 4.7;
      icon = "🥪";
    },
    {
      route = "Chandigarh-Delhi";
      name = "Jalandhar Hatti";
      description = "Vegetarian dhaba with great north Indian cuisine.";
      coordinates = (30.7333, 76.7794);
      type_ = #restaurant;
      rating = 4.1;
      icon = "🌮";
    },
    {
      route = "Mumbai-Pune";
      name = "Hotel Jagtap";
      description = "Family-style restaurant with diverse menu.";
      coordinates = (18.5204, 73.8567);
      type_ = #restaurant;
      rating = 4.3;
      icon = "🥘";
    },
    {
      route = "Chandigarh-Delhi";
      name = "Sardarji's Dhaba";
      description = "Traditional Punjabi dhaba with homemade feel.";
      coordinates = (30.7333, 76.7794);
      type_ = #restaurant;
      rating = 4.6;
      icon = "🍲";
    },
    {
      route = "Mumbai-Pune";
      name = "Shree Krishna Misal";
      description = "Spicy misal pav and Maharashtrian snacks.";
      coordinates = (19.076, 72.8777);
      type_ = #streetFood;
      rating = 4.8;
      icon = "🌯";
    },
    {
      route = "Chandigarh-Delhi";
      name = "Giani Tea Stall";
      description = "Famous tea and samosas stop.";
      coordinates = (30.7333, 76.7794);
      type_ = #cafe;
      rating = 4.7;
      icon = "🍵";
    },
    {
      route = "Mumbai-Pune";
      name = "Sunny's Cafe";
      description = "Cozy cafe with good coffee and snacks.";
      coordinates = (18.5204, 73.8567);
      type_ = #cafe;
      rating = 4.0;
      icon = "🍞";
    },
    {
      route = "Chandigarh-Delhi";
      name = "Billing Dairy Farm";
      description = "Fresh dairy products and North Indian dishes.";
      coordinates = (30.7333, 76.7794);
      type_ = #restaurant;
      rating = 4.4;
      icon = "🥛";
    },
    {
      route = "Mumbai-Pune";
      name = "Dosa Delight";
      description = "Variety of dosas and South Indian cuisine.";
      coordinates = (19.076, 72.8777);
      type_ = #streetFood;
      rating = 4.6;
      icon = "🧇";
    },
  ]);

  // ---------------------------------------------------------------------------
  // CORE FUNCTIONALITY
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // APPROVAL SYSTEM
  // ---------------------------------------------------------------------------
  public query ({ caller }) func isCallerApproved() : async Bool {
    AccessControl.hasPermission(accessControlState, caller, #admin) or UserApproval.isApproved(approvalState, caller);
  };

  public shared ({ caller }) func requestApproval() : async () {
    UserApproval.requestApproval(approvalState, caller);
  };

  public shared ({ caller }) func setApproval(user : Principal, status : UserApproval.ApprovalStatus) : async () {
    guardAdmin(caller);
    UserApproval.setApproval(approvalState, user, status);
  };

  public query ({ caller }) func listApprovals() : async [UserApproval.UserApprovalInfo] {
    guardAdmin(caller);
    UserApproval.listApprovals(approvalState);
  };

  // ---------------------------------------------------------------------------
  // User Profile
  // ---------------------------------------------------------------------------
  public shared ({ caller }) func updateProfile(name : Text, bio : Text, phone : Text, upiId : Text, photo : ?Storage.ExternalBlob) : async () {
    guardAccess(caller, #user);
    let newProfile : Profile = {
      principal = caller;
      name;
      bio;
      phone;
      upiId;
      verified = false;
      profilePhoto = photo;
    };

    profiles.add(caller, newProfile);
  };

  public query ({ caller }) func getProfile(user : Principal) : async Profile {
    // Public information - accessible to all including guests
    switch (profiles.get(user)) {
      case (?profile) { profile };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  public query ({ caller }) func listProfiles() : async [Profile] {
    // Public information - accessible to all including guests
    profiles.values().toArray().sort();
  };

  // Admin can get all users
  public query ({ caller }) func getAllUsers() : async [TripMember] {
    guardAdmin(caller);

    let tempList = List.empty<TripMember>();

    for ((principal, profile) in profiles.entries()) {
      let status = if (UserApproval.isApproved(approvalState, principal)) {
        #approved;
      } else if (AccessControl.hasPermission(accessControlState, principal, #admin)) {
        #approved;
      } else { #pending };

      let tripMember : TripMember = {
        profile;
        status;
      };

      tempList.add(tripMember);
    };

    tempList.toArray();
  };

  // Add admin registration with metadata and verification status
  public shared ({ caller }) func adminRegister(principal : Principal, name : Text, bio : Text, phone : Text, upiId : Text, photo : ?Storage.ExternalBlob) : async () {
    guardAdmin(caller);

    let newProfile : Profile = {
      principal;
      name;
      bio;
      phone;
      upiId;
      verified = false;
      profilePhoto = photo;
    };

    profiles.add(principal, newProfile);
  };

  public shared ({ caller }) func addProfilePhoto(photo : Storage.ExternalBlob) : async () {
    guardAccess(caller, #user);
    switch (profiles.get(caller)) {
      case (?profile) {
        let updatedProfile = {
          profile with
          profilePhoto = ?photo;
        };
        profiles.add(caller, updatedProfile);
      };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  // ---------------------------------------------------------------------------
  // Trip Post
  // ---------------------------------------------------------------------------
  public shared ({ caller }) func createTrip(origin : Text, destination : Text, seats : Nat, payment : PaymentPreference, vehicle : VehicleType, startDate : Time.Time, endDate : Time.Time, amount : ?Nat, description : Text) : async Nat {
    guardAccess(caller, #user);

    let tripId = nextTripId;
    nextTripId += 1;

    let trip : Trip = {
      id = tripId;
      owner = caller;
      origin;
      destination;
      seats;
      payment;
      vehicle;
      startDate;
      endDate;
      amount;
      description;
      open = true;
    };

    trips.add(tripId, trip);

    tripId;
  };

  public shared ({ caller }) func closeTrip(tripId : Nat) : async () {
    guardAccess(caller, #user);

    switch (trips.get(tripId)) {
      case (?trip) {
        if (trip.owner != caller) {
          Runtime.trap("Only trip owner can close trip");
        };
        let updatedTrip = { trip with open = false };
        trips.add(tripId, updatedTrip);
      };
      case (null) { Runtime.trap("Trip not found") };
    };
  };

  public query ({ caller }) func getTrip(id : Nat) : async Trip {
    // Public information - accessible to all including guests
    switch (trips.get(id)) {
      case (?trip) { trip };
      case (null) { Runtime.trap("Trip not found") };
    };
  };

  public query ({ caller }) func getOpenTrips() : async [Trip] {
    // Public information - accessible to all including guests
    trips.values().filter(func(t) { t.open }).toArray();
  };

  public query ({ caller }) func getUserTrips(user : Principal) : async [Trip] {
    // Public information - accessible to all including guests
    trips.values().filter(func(t) { t.owner == user }).toArray();
  };

  public query ({ caller }) func getTrips() : async [Trip] {
    // Public information - accessible to all including guests
    trips.values().toArray();
  };

  // ---------------------------------------------------------------------------
  // Trip Requests for Travelers
  // ---------------------------------------------------------------------------
  public shared ({ caller }) func requestTrip(tripId : Nat, message : Text) : async Nat {
    guardAccess(caller, #user);

    let requestId = nextRequestId;
    nextRequestId += 1;

    let request : TripJoinRequest = {
      id = requestId;
      tripId;
      applicant = caller;
      message;
      approved = false;
    };

    tripRequests.add(requestId, request);

    requestId;
  };

  public shared ({ caller }) func approveTripRequest(requestId : Nat) : async () {
    guardAccess(caller, #user);

    switch (tripRequests.get(requestId)) {
      case (?request) {
        switch (trips.get(request.tripId)) {
          case (?trip) {
            if (trip.owner != caller) {
              Runtime.trap("Only trip owner can approve requests");
            };

            let updatedRequest = {
              request with approved = true;
            };
            tripRequests.add(requestId, updatedRequest);

            // Reduce available seats
            let updatedTrip = {
              trip with seats = trip.seats - 1 : Nat;
            };
            trips.add(trip.id, updatedTrip);
          };
          case (null) { Runtime.trap("Trip not found") };
        };
      };
      case (null) { Runtime.trap("Request not found") };
    };
  };

  public shared ({ caller }) func rejectTripRequest(requestId : Nat) : async () {
    guardAccess(caller, #user);

    switch (tripRequests.get(requestId)) {
      case (?request) {
        switch (trips.get(request.tripId)) {
          case (?trip) {
            if (trip.owner != caller) {
              Runtime.trap("Only trip owner can reject requests");
            };

            // Remove the request from the persistent requests map
            tripRequests.remove(requestId);
          };
          case (null) { Runtime.trap("Trip not found") };
        };
      };
      case (null) { Runtime.trap("Request not found") };
    };
  };

  public query ({ caller }) func getUserTripRequests(user : Principal) : async [TripJoinRequest] {
    // Users can only view their own requests, admins can view any
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own trip requests");
    };
    tripRequests.values().filter(func(r) { r.applicant == user }).toArray();
  };

  public query ({ caller }) func getTripRequests(tripId : Nat) : async [TripJoinRequest] {
    // Only trip owner or admin can view requests for a trip
    switch (trips.get(tripId)) {
      case (?trip) {
        if (trip.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only trip owner can view trip requests");
        };
        tripRequests.values().filter(func(r) { r.tripId == tripId }).toArray();
      };
      case (null) { Runtime.trap("Trip not found") };
    };
  };

  public query ({ caller }) func getAllTripRequests() : async [TripJoinRequest] {
    // Admin-only function
    guardAdmin(caller);
    tripRequests.values().toArray();
  };

  // ---------------------------------------------------------------------------
  // Reviews
  // ---------------------------------------------------------------------------
  public shared ({ caller }) func leaveReview(to : Principal, rating : Nat, comment : Text) : async () {
    guardAccess(caller, #user);

    // Validate rating range (1-5)
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };

    let review : Review = {
      from = caller;
      to;
      rating;
      comment;
    };
    reviews.add(review);
  };

  public query ({ caller }) func getUserReviews(user : Principal) : async [Review] {
    // Public information - accessible to all including guests
    reviews.toArray().filter(func(r) { r.to == user });
  };

  public query ({ caller }) func getUserAverageRating(user : Principal) : async Float {
    // Public information - accessible to all including guests
    let userReviews = reviews.toArray().filter(func(r) { r.to == user });

    if (userReviews.size() == 0) {
      return 0.0;
    };

    let total = userReviews.foldLeft(
      0,
      func(sum, review) { sum + review.rating },
    );

    total.toFloat() / (userReviews.size()).toInt().toFloat();
  };

  public query ({ caller }) func getAllReviews() : async [Review] {
    // Public information - accessible to all including guests
    reviews.toArray();
  };

  // ---------------------------------------------------------------------------
  // Food Suggestions Query
  // ---------------------------------------------------------------------------
  public query ({ caller }) func getFoodSuggestions() : async [FoodSuggestion] {
    // Public information - accessible to all including guests
    foodSuggestions.toArray();
  };

  public query ({ caller }) func getRouteSuggestions(route : Text) : async [FoodSuggestion] {
    // Public information - accessible to all including guests
    foodSuggestions.toArray().filter(func(s) { Text.equal(s.route, route) });
  };

  // ---------------------------------------------------------------------------
  // Helper functions
  // ---------------------------------------------------------------------------
  func guardAccess(caller : Principal, role : AccessControl.UserRole) : () {
    if (not AccessControl.hasPermission(accessControlState, caller, role)) {
      switch (role) {
        case (#guest) { Runtime.trap("Unauthorized: Only guests can perform this action") };
        case (#user) { Runtime.trap("Unauthorized: Only users can perform this action") };
        case (#admin) { Runtime.trap("Unauthorized: Only admins can perform this action") };
      };
    };
  };

  func guardAdmin(caller : Principal) : () {
    guardAccess(caller, #admin);
  };
};
