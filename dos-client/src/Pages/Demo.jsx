import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { Card } from "primereact/card";

const DEMO_USERS = [
  {
    role: "admin",
    name: "Admin",
    email: "admin@yopmail.com",
    password: "DigitalOutPass@123",
    details: "System Administrator",
  },
  {
    role: "warden",
    name: "Warden One",
    email: "warden1@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Mobile: 9876543210",
  },
  {
    role: "warden",
    name: "Warden Two",
    email: "warden2@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Mobile: 9876543212",
  },
  {
    role: "security",
    name: "Security One",
    email: "security1@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Mobile: 9876543220",
  },
  {
    role: "security",
    name: "Security Two",
    email: "security2@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Mobile: 9876543222",
  },
  {
    role: "student",
    name: "Student 1",
    email: "student1@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: CSE | Mobile: 9876543301",
  },
  {
    role: "student",
    name: "Student 2",
    email: "student2@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: ECE | Mobile: 9876543302",
  },
  {
    role: "student",
    name: "Student 3",
    email: "student3@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: EEE | Mobile: 9876543303",
  },
  {
    role: "student",
    name: "Student 4",
    email: "student4@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: MECH | Mobile: 9876543304",
  },
  {
    role: "student",
    name: "Student 5",
    email: "student5@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: CIVIL | Mobile: 9876543305",
  },
  {
    role: "student",
    name: "Student 6",
    email: "student6@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: CSE | Mobile: 9876543306",
  },
  {
    role: "student",
    name: "Student 7",
    email: "student7@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: ECE | Mobile: 9876543307",
  },
  {
    role: "student",
    name: "Student 8",
    email: "student8@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: EEE | Mobile: 9876543308",
  },
  {
    role: "student",
    name: "Student 9",
    email: "student9@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: MECH | Mobile: 9876543309",
  },
  {
    role: "student",
    name: "Student 10",
    email: "student10@yopmail.com",
    password: "DigitalOutPass@123",
    details: "Dept: CIVIL | Mobile: 9876543310",
  },
];

const ROLE_SEVERITY = {
  admin: "danger",
  warden: "warning",
  security: "info",
  student: "success",
};

export default function Demo({ toast }) {
  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      toast?.current?.show({
        severity: "success",
        summary: "Copied",
        detail: `${label} copied to clipboard`,
        life: 2000,
      });
    } catch {
      toast?.current?.show({
        severity: "error",
        summary: "Copy Failed",
        detail: "Could not copy to clipboard",
        life: 2000,
      });
    }
  };

  const roleBodyTemplate = (rowData) => (
    <Tag
      value={rowData.role.toUpperCase()}
      severity={ROLE_SEVERITY[rowData.role] || "secondary"}
    />
  );

  const emailBodyTemplate = (rowData) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <span>{rowData.email}</span>
      <Button
        icon="pi pi-copy"
        className="p-button-text p-button-sm"
        tooltip="Copy Email"
        onClick={() => copyText(rowData.email, "Email")}
      />
    </div>
  );

  const passwordBodyTemplate = (rowData) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <code>{rowData.password}</code>
      <Button
        icon="pi pi-copy"
        className="p-button-text p-button-sm"
        tooltip="Copy Password"
        onClick={() => copyText(rowData.password, "Password")}
      />
    </div>
  );

  return (
    <div style={{ padding: "2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <Card
        title="Demo User Credentials"
        subTitle="Click any copy icon to copy the email or password for quick login"
      >
        <DataTable
          value={DEMO_USERS}
          stripedRows
          responsiveLayout="scroll"
          size="small"
        >
          <Column field="role" header="Role" body={roleBodyTemplate} sortable />
          <Column field="name" header="Name" sortable />
          <Column field="email" header="Email" body={emailBodyTemplate} />
          <Column
            field="password"
            header="Password"
            body={passwordBodyTemplate}
          />
          <Column field="details" header="Details" />
        </DataTable>
      </Card>
    </div>
  );
}
