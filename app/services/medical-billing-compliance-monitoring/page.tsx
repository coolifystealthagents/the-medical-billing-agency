import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Compliance Monitoring", "description": "The work includes regular audits of billing activities against regulatory standards, identification of compliance gaps and risk areas.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-compliance-monitoring"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-compliance-monitoring.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-compliance-monitoring")!; return <Landing s={s}/>}
