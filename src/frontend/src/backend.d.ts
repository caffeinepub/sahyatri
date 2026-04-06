import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Trip {
    id: bigint;
    destination: string;
    endDate: Time;
    owner: Principal;
    open: boolean;
    origin: string;
    description: string;
    seats: bigint;
    vehicle: VehicleType;
    amount?: bigint;
    payment: PaymentPreference;
    startDate: Time;
}
export type Time = bigint;
export interface Profile {
    bio: string;
    principal: Principal;
    verified: boolean;
    name: string;
    profilePhoto?: ExternalBlob;
    upiId: string;
    phone: string;
}
export type VehicleType = {
    __kind__: "car";
    car: null;
} | {
    __kind__: "suv";
    suv: null;
} | {
    __kind__: "van";
    van: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "bike";
    bike: null;
};
export interface UserApprovalInfo {
    status: ApprovalStatus;
    principal: Principal;
}
export interface TripMember {
    status: ApprovalStatus;
    profile: Profile;
}
export interface FoodSuggestion {
    icon: string;
    name: string;
    type: Variant_streetFood_cafe_restaurant;
    description: string;
    rating: number;
    route: string;
    coordinates: [number, number];
}
export interface TripJoinRequest {
    id: bigint;
    applicant: Principal;
    tripId: bigint;
    approved: boolean;
    message: string;
}
export interface Review {
    to: Principal;
    from: Principal;
    comment: string;
    rating: bigint;
}
export enum ApprovalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum PaymentPreference {
    free = "free",
    fixedContribution = "fixedContribution",
    fuelSplit = "fuelSplit"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_streetFood_cafe_restaurant {
    streetFood = "streetFood",
    cafe = "cafe",
    restaurant = "restaurant"
}
export interface backendInterface {
    addProfilePhoto(photo: ExternalBlob): Promise<void>;
    adminRegister(principal: Principal, name: string, bio: string, phone: string, upiId: string, photo: ExternalBlob | null): Promise<void>;
    approveTripRequest(requestId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    closeTrip(tripId: bigint): Promise<void>;
    createTrip(origin: string, destination: string, seats: bigint, payment: PaymentPreference, vehicle: VehicleType, startDate: Time, endDate: Time, amount: bigint | null, description: string): Promise<bigint>;
    getAllReviews(): Promise<Array<Review>>;
    getAllTripRequests(): Promise<Array<TripJoinRequest>>;
    getAllUsers(): Promise<Array<TripMember>>;
    getCallerUserRole(): Promise<UserRole>;
    getFoodSuggestions(): Promise<Array<FoodSuggestion>>;
    getOpenTrips(): Promise<Array<Trip>>;
    getProfile(user: Principal): Promise<Profile>;
    getRouteSuggestions(route: string): Promise<Array<FoodSuggestion>>;
    getTrip(id: bigint): Promise<Trip>;
    getTripRequests(tripId: bigint): Promise<Array<TripJoinRequest>>;
    getTrips(): Promise<Array<Trip>>;
    getUserAverageRating(user: Principal): Promise<number>;
    getUserReviews(user: Principal): Promise<Array<Review>>;
    getUserTripRequests(user: Principal): Promise<Array<TripJoinRequest>>;
    getUserTrips(user: Principal): Promise<Array<Trip>>;
    isCallerAdmin(): Promise<boolean>;
    isCallerApproved(): Promise<boolean>;
    leaveReview(to: Principal, rating: bigint, comment: string): Promise<void>;
    listApprovals(): Promise<Array<UserApprovalInfo>>;
    listProfiles(): Promise<Array<Profile>>;
    rejectTripRequest(requestId: bigint): Promise<void>;
    requestApproval(): Promise<void>;
    requestTrip(tripId: bigint, message: string): Promise<bigint>;
    setApproval(user: Principal, status: ApprovalStatus): Promise<void>;
    updateProfile(name: string, bio: string, phone: string, upiId: string, photo: ExternalBlob | null): Promise<void>;
}
