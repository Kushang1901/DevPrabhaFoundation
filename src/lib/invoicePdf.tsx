import React from "react";
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from "@react-pdf/renderer";
import { TRUST_DETAILS, BANK_DETAILS } from "@/data";

export interface InvoiceDonationData {
  id: string;
  invoiceNumber: string;
  amount: number;
  payableAmount: number;
  currency: string;
  usdAmount?: number;
  name: string;
  email: string;
  phone: string;
  pan?: string;
  address?: string;
  frequency: string;
  dedicateTo?: string;
  isAnonymous: boolean;
  upiRef: string;
  paidAt: Date;
}

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1e293b",
    backgroundColor: "#ffffff",
  },
  header: {
    backgroundColor: "#1b4332",
    color: "#ffffff",
    padding: 18,
    borderRadius: 6,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orgName: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  orgSub: {
    fontSize: 8.5,
    color: "#d1fae5",
  },
  badge: {
    backgroundColor: "#d97706",
    color: "#ffffff",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 4,
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
  },
  metaBlock: {
    width: "48%",
  },
  label: {
    fontSize: 8,
    color: "#64748b",
    textTransform: "uppercase",
    marginBottom: 2,
    fontFamily: "Helvetica-Bold",
  },
  value: {
    fontSize: 10,
    color: "#0f172a",
    fontFamily: "Helvetica-Bold",
  },
  section: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    padding: 12,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: "#1b4332",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 4,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  rowKey: {
    color: "#475569",
    fontSize: 9.5,
  },
  rowVal: {
    color: "#0f172a",
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    maxWidth: "62%",
    textAlign: "right",
  },
  amountBox: {
    backgroundColor: "#ecfdf5",
    borderWidth: 1,
    borderColor: "#a7f3d0",
    borderRadius: 6,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 10,
    color: "#065f46",
    fontFamily: "Helvetica-Bold",
  },
  amountValue: {
    fontSize: 18,
    color: "#064e3b",
    fontFamily: "Helvetica-Bold",
  },
  legalBox: {
    backgroundColor: "#fffbeb",
    borderWidth: 1,
    borderColor: "#fde68a",
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
  legalText: {
    fontSize: 8.5,
    color: "#78350f",
    lineHeight: 1.4,
  },
  footer: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#cbd5e1",
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#64748b",
  },
});

const InvoiceDocument: React.FC<{ data: InvoiceDonationData }> = ({ data }) => {
  const paidDateStr = data.paidAt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const donorDisplayName = data.isAnonymous ? "Anonymous Well-Wisher" : data.name;

  return (
    <Document title={`Donation Invoice ${data.invoiceNumber}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.orgName}>{TRUST_DETAILS.ngoName}</Text>
            <Text style={styles.orgSub}>{TRUST_DETAILS.ngoType}</Text>
            <Text style={styles.orgSub}>{TRUST_DETAILS.registeredOffice}</Text>
          </View>
          <Text style={styles.badge}>80G DONATION RECEIPT</Text>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaBlock}>
            <Text style={styles.label}>Invoice / Receipt No.</Text>
            <Text style={styles.value}>{data.invoiceNumber}</Text>
          </View>
          <View style={styles.metaBlock}>
            <Text style={styles.label}>Payment Date</Text>
            <Text style={styles.value}>{paidDateStr}</Text>
          </View>
        </View>

        <View style={styles.amountBox}>
          <View>
            <Text style={styles.amountLabel}>Verified Donation Amount</Text>
            <Text style={{ fontSize: 8.5, color: "#047857", marginTop: 2 }}>
              Frequency: {data.frequency} • UPI Ref: {data.upiRef}
            </Text>
          </View>
          <Text style={styles.amountValue}>
            INR {data.payableAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Donor Details</Text>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Donor Name</Text>
            <Text style={styles.rowVal}>{donorDisplayName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Email</Text>
            <Text style={styles.rowVal}>{data.email}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Phone</Text>
            <Text style={styles.rowVal}>{data.phone}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>PAN</Text>
            <Text style={styles.rowVal}>{data.pan || "Not Provided"}</Text>
          </View>
          {data.address && data.address !== "Not Provided" ? (
            <View style={styles.row}>
              <Text style={styles.rowKey}>Address</Text>
              <Text style={styles.rowVal}>{data.address}</Text>
            </View>
          ) : null}
          {data.dedicateTo ? (
            <View style={styles.row}>
              <Text style={styles.rowKey}>Dedicated To</Text>
              <Text style={styles.rowVal}>{data.dedicateTo}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment & Trust Verification</Text>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Donation ID</Text>
            <Text style={styles.rowVal}>DPF-{data.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Payment Mode</Text>
            <Text style={styles.rowVal}>UPI Direct Transfer ({BANK_DETAILS.bankName})</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>UPI Reference / UTR</Text>
            <Text style={styles.rowVal}>{data.upiRef}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Trust Reg. No.</Text>
            <Text style={styles.rowVal}>
              {TRUST_DETAILS.registrationNumber} (Darpan: {TRUST_DETAILS.darpanId})
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Section 12A</Text>
            <Text style={styles.rowVal}>{TRUST_DETAILS.section12A}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowKey}>Section 80G</Text>
            <Text style={styles.rowVal}>{TRUST_DETAILS.section80G}</Text>
          </View>
        </View>

        <View style={styles.legalBox}>
          <Text style={styles.legalText}>
            {BANK_DETAILS.taxExemption}. This receipt is automatically generated upon server-side
            verification of the UPI credit in {TRUST_DETAILS.ngoName}&apos;s bank account and does not
            require a physical signature.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text>
            {TRUST_DETAILS.contactEmail} • {TRUST_DETAILS.contactPhone}
          </Text>
          <Text>{TRUST_DETAILS.website}</Text>
        </View>
      </Page>
    </Document>
  );
};

export async function renderInvoicePdfBuffer(data: InvoiceDonationData): Promise<Buffer> {
  return await renderToBuffer(<InvoiceDocument data={data} />);
}
