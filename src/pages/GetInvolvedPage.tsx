import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import PageMeta from "../components/layout/PageMeta";
import "../styles/internal-pages.css";

const paths = [
  { n:"01", title:"Connect", body:"Stay connected with Behind The Pulpit Ministry and learn about opportunities to participate in the life of the ministry.", to:"/contact?topic=general%20enquiry", action:"Contact BTP" },
  { n:"02", title:"Participate", body:"Take part in BTP programs, gatherings, camps and ministry activities as opportunities become available.", to:"/events", action:"View events" },
  { n:"03", title:"Serve", body:"Use your gifts, time and abilities in ways that strengthen ministry programs and support pastors' children.", to:"/contact?topic=serve", action:"Start a conversation" },
  { n:"04", title:"Support", body:"Support the work of BTP as it develops environments for restoration, discipleship, fellowship and growth.", to:"/donate", action:"Support BTP" },
  { n:"05", title:"Partner", body:"Churches, ministries and individuals can connect with BTP to explore meaningful ministry partnership.", to:"/contact?topic=partnership", action:"Discuss partnership" },
];
export default function GetInvolvedPage(){return <main className="internal-page">
<PageMeta title="Get Involved" description="Connect, participate, serve, support or partner with Behind The Pulpit Ministry." />
<header className="internal-hero"><p>GET INVOLVED / BTP</p><h1>THERE IS<br />A PLACE TO<br /><em>TAKE PART.</em></h1><div className="internal-hero-note"><span>CONNECT / PARTICIPATE / SERVE / SUPPORT / PARTNER</span><p>Engagement with BTP can take different forms. Start with the path that best reflects how you would like to connect with the ministry.</p></div></header>
<section className="involvement-paths">{paths.map(item=><article key={item.n}><span>{item.n}</span><h2>{item.title}</h2><p>{item.body}</p><Link to={item.to}>{item.action}<ArrowUpRight size={16}/></Link></article>)}</section>
</main>}
