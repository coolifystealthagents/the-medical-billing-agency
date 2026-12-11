import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Worklist Organization", "description": "The work includes customized billing worklist templates tailored to practice needs, prioritized task lists to streamline billing workflows.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-worklist-organization"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-worklist-organization.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-worklist-organization")!; return <Landing s={s}/>}
