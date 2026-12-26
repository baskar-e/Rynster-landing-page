import Link from "next/link";
import { Check } from "lucide-react";

const groups = [
  { n:"01 / UNDERSTAND", title:"Get useful project context", text:"Let a compatible AI client explore a project through Rynster's local MCP connection.", items:["Search project files and globs (project_find_files)","Read multiple files in one call (project_read_many)","Inspect directory structure and project metadata","Review Git status, diffs, history (git_log), and branches (git_branches)"] },
  { n:"02 / MAKE CHANGES", title:"Keep edits visible", text:"Review proposed work in the context of your project and stay in control of applying changes.", items:["Single-file and batch multi-file patches under one combined diff and approval","Dedicated create, move/rename, and delete tools (delete denied by default)","SHA-256 optimistic revision checks to reject stale edits","Isolated Git worktree sessions"] },
  { n:"03 / SETUP & BOUNDARIES", title:"Fast setup, strict rules", text:"Configure project permissions and approval behavior around your own workflow.", items:["Guided setup with rynster init (safe config + MCP client snippet)","Built-in quick tunnel helper (rynster start --tunnel cloudflared)","Project-specific permissions and protected-file rules","Authenticated local/remote connections with revocable OAuth grants"] },
];
export const metadata = {
  title: "Features",
  description:
    "Explore Rynster's 24 MCP tools: batch patches, multi-file reads, glob search, Git history and branches, secret guards, worktrees, rynster init, and built-in Cloudflare quick tunnels.",
  alternates: { canonical: "/features" },
};
export default function Features(){return <><div className="page-hero"><div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)]"><div className="eyebrow">What Rynster helps you do</div><h1>More context for your AI.<br />More say for you.</h1><p>Rynster connects an AI client to the local project you choose, with workflows that keep changes understandable and reviewable.</p></div></div><div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)] page-section">{groups.map(g=><section className="feature-row" key={g.n}><div className="section-kicker">{g.n}</div><h2>{g.title}</h2><p>{g.text}</p><ul className="feature-list">{g.items.map(i=><li key={i}><span><Check size={15} strokeWidth={2} aria-hidden="true"/></span>{i}</li>)}</ul></section>)}<div className="callout">Available tools and controls depend on the Rynster release and client configuration. Check the documentation for the version you are using.</div><Link className="button button-dark" href="/docs">Explore the documentation</Link></div></>}
