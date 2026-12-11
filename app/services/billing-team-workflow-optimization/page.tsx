import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Team Workflow Optimization", "description": "The work includes assessment of current billing team processes, implementation plan for workflow improvements.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/billing-team-workflow-optimization"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/billing-team-workflow-optimization.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-team-workflow-optimization")!; return <Landing s={s}/>}
