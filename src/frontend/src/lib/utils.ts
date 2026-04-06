import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { PaymentPreference, VehicleType } from "../backend.d";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatDate(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function dateToNs(dateStr: string): bigint {
  return BigInt(new Date(dateStr).getTime()) * 1_000_000n;
}

export function vehicleLabel(vehicle: VehicleType): string {
  switch (vehicle.__kind__) {
    case "car":
      return "Car";
    case "suv":
      return "SUV";
    case "van":
      return "Van";
    case "bike":
      return "Bike";
    case "other":
      return vehicle.other || "Other";
    default:
      return "Vehicle";
  }
}

export function paymentLabel(payment: string): string {
  switch (payment) {
    case "free":
      return "Free (Company Only)";
    case "fuelSplit":
      return "Fuel Split";
    case "fixedContribution":
      return "Fixed Contribution";
    default:
      return payment;
  }
}
