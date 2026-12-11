import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Operational Efficiency Tools Support", "description": "The work includes assessment of current billing processes to identify inefficiencies, implementation of software tools designed to streamline billing operations.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-operational-efficiency-tools"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-operational-efficiency-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-operational-efficiency-tools")!; return <Landing s={s}/>}
