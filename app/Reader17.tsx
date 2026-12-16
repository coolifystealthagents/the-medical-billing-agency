"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/claims-preparation-support", "/services/provider-enrollment-admin-support", "/services/prior-authorization-tracking", "/services/denial-queue-coordination", "/services/payment-posting-support", "/services/eligibility-workflow-support", "/services/aging-report-support", "/services/patient-account-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
