import "./globals.css";
import React from "react";
export const viewport = { width: "device-width", initialScale: 1 };
export const metadata = { title: "Premium School Management System", description: "School ERP — students, teachers, attendance, examinations, fees, payroll and more." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
