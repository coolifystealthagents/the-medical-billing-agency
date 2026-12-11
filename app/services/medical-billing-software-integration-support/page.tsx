import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Software Integration Support", "description": "The work includes assisting with the setup and configuration of billing software and coordinating data migration and system testing.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-software-integration-support"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-software-integration-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-software-integration-support")!; return <Landing s={s}/>}
