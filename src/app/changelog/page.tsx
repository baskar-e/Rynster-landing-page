import Link from "next/link";

export const metadata = {
  title: "Changelog",
  description:
    "Release notes and update history for the rynster npm package.",
  alternates: { canonical: "/changelog" },
};

export default function Changelog() {
  return <>
    <div className="page-hero"><div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)]">
      <div className="eyebrow">Changelog / Rynster CLI</div>
      <h1>Release notes.<br />What changed.</h1>
      <p>Published updates for the <code>rynster</code> npm package. Every release also ships <code>CHANGELOG.md</code> inside the installed package.</p>
    </div></div>

    <div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)] page-section legal-copy">
      <section><h2>0.1.3 &mdash; 2026-12-19</h2>
        <p>Guided setup, built-in Cloudflare quick tunnel, 8 new MCP tools, and documentation polish.</p>
        <ul className="mt-3 max-w-[690px] list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-[#627168]">
          <li>Add <code>rynster init</code> setup wizard to create a safe <code>agent.config.json</code>, detect <code>package.json</code> scripts as structured commands, register a project, and print copy-paste MCP client config.</li>
          <li>Add <code>rynster start --tunnel cloudflared</code> built-in quick-tunnel helper (loopback-only, <code>shell: false</code>, automatic HTTPS origin configuration, and clean shutdown).</li>
          <li>Add 8 MCP tools (24 total): <code>project_batch_patch</code>, <code>project_read_many</code>, <code>project_find_files</code>, <code>git_log</code>, <code>git_branches</code>, <code>project_create</code>, <code>project_move</code>, and <code>project_delete</code>.</li>
          <li>Add root <code>SECURITY.md</code>, document <code>rynster status</code> / <code>rynster unregister</code> and the expanded secret blocklist, and point npm README/homepage links to this website.</li>
        </ul>
      </section>

      <section><h2>0.1.2 &mdash; 2026-11-06</h2>
        <p>Documentation and dependency maintenance. No change to supported runtimes or the permission model.</p>
        <ul className="mt-3 max-w-[690px] list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-[#627168]">
          <li>Add a clearer README introduction and links to the website and how-it-works guide.</li>
          <li>Update the release-file installation example to the current version.</li>
          <li>Refresh compatible production dependencies to resolve npm audit advisories.</li>
        </ul>
      </section>

      <section><h2>0.1.1 &mdash; 2026-10-24</h2>
        <p>Documentation and packaging update. No change to supported runtimes or the permission model.</p>
        <ul className="mt-3 max-w-[690px] list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-[#627168]">
          <li>Update the README&rsquo;s release-file install example to the current version.</li>
        </ul>
      </section>

      <section><h2>0.1.0 &mdash; 2026-10-18</h2>
        <p>Rynster connects MCP clients to local coding projects through stdio or an authenticated HTTP endpoint. This first npm release uses the <code>rynster</code> package name and executable.</p>
        <ul className="mt-3 max-w-[690px] list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-[#627168]">
          <li>Register local projects and expose their file, search, Git, and workflow tools.</li>
          <li>Approve edits and configured development commands from the local terminal.</li>
          <li>Protect credentials and project boundaries; optionally work in Git worktrees.</li>
          <li>Connect remote clients through a user-managed HTTPS tunnel with project-scoped OAuth grants, automatic refresh, and local grant listing/revocation commands.</li>
          <li>Diagnose HTTP OAuth discovery with <code>rynster doctor</code>.</li>
          <li>Display the optional Ko-fi link with <code>rynster support</code>.</li>
          <li>Protect Windows credentials with native ACLs, reject linked credential stores and alternate data streams, and support installed npm commands without a batch launcher.</li>
          <li>Apply Windows ACLs without loading PowerShell modules; retain strict file identities by requiring runtimes with the upstream libuv fix.</li>
          <li>Validate source line endings and exercise the release workflow on both Linux and Windows CI runners.</li>
        </ul>
        <p className="mt-3">Supported runtimes are Node.js 22.17+ within 22.x and Node.js 24.2+ within 24.x. Linux and Windows have separate verification records; macOS has not been verified. Configured project scripts execute with the host user&rsquo;s permissions and are not OS-sandboxed. See the <Link href="/security">security policy</Link> for the trust boundary and remaining race limitations.</p>
        <p>This release starts fresh with <code>RYNSTER_*</code> settings and <code>~/.rynster/oauth.json</code>. Earlier development product settings and credential stores are not imported. Claude/ChatGPT onboarding and reads were exercised with earlier development builds under the old package name; those results do not verify live onboarding with this renamed tarball. Additional ChatGPT token-renewal and other lifecycle checks are deferred.</p>
        <p>The CLI is proprietary and free to use for personal and internal business purposes, including commercial work and client projects. Redistribution, resale, modification, and offering the CLI itself as a service require separate written permission. See the <Link href="/license">license</Link> for complete terms. Third-party components retain their own licenses. Rynster Connect remains proprietary under separate terms and is not included in this release. The source repository remains private.</p>
        <p>Copyright holder: Baskar Ellangudi. Report security vulnerabilities privately to <a href="mailto:baskar12ai@gmail.com?subject=Rynster%20security%20report">baskar12ai@gmail.com</a>; see the <Link href="/security">security page</Link> for reporting instructions.</p>
      </section>

      <p>Support development (optional): <a href="https://ko-fi.com/bas12" target="_blank" rel="noreferrer">ko-fi.com/bas12</a>.</p>
    </div>
  </>;
}
