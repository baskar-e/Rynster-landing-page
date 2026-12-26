import Link from "next/link";

export const metadata = {
  title: "License",
  description:
    "Rynster CLI Proprietary License v1.0 — free for personal and internal business use, including commercial and client work.",
  alternates: { canonical: "/license" },
};

export default function License() {
  return <>
    <div className="page-hero"><div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)]">
      <div className="eyebrow">License / Version 1.0</div>
      <h1>Rynster CLI<br />Proprietary License.</h1>
      <p>Copyright &copy; 2026 Baskar Ellangudi. All rights reserved except as expressly granted below. The CLI is free for personal and internal business use, including commercial and client work.</p>
    </div></div>

    <div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-[600px]:w-[calc(100%-36px)] page-section legal-copy">
      <section><h2>1. Scope</h2>
        <p>This license applies to the Rynster command-line application distributed as the official <code>rynster</code> npm package and to Rynster-owned code included in that application (the &ldquo;Software&rdquo;). The copyright holders are the &ldquo;Licensor&rdquo;. The Software is proprietary software, provided free of charge for the uses permitted below. It is not offered under an open-source license.</p>
      </section>

      <section><h2>2. Permitted use</h2>
        <p>Subject to these terms, the Licensor grants you a non-exclusive, non-transferable, royalty-free license to download, install, and run the Software for your own personal use and for your organization&rsquo;s internal business purposes, including commercial work and work on client projects. You may make copies needed for those installations, internal deployment, ordinary package caching, and backups, retaining this license and notices. You may connect your own authorized MCP clients to your running installation and use the documented configuration and integration interfaces.</p>
        <p>No payment, subscription, or donation is required for these permitted uses of this version. Your projects, files, and work produced using the Software remain yours or their respective owners&rsquo;; this license makes no ownership claim over them and does not restrict their use or distribution.</p>
      </section>

      <section><h2>3. Restrictions</h2>
        <p>Except with the Licensor&rsquo;s separate written permission, you may not:</p>
        <ul className="mt-3 max-w-[690px] list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-[#627168]">
          <li>Redistribute, publish, sell, sublicense, rent, or transfer the Software or copies of it to third parties, including as part of another product.</li>
          <li>Modify, translate, or create derivative versions of the Software.</li>
          <li>Offer the Software itself to third parties as a hosted or managed service.</li>
          <li>Remove or alter copyright, license, or other proprietary notices, or represent the Software as your own product.</li>
          <li>Reverse engineer, decompile, or disassemble the Software, except to the extent applicable law permits these activities despite this restriction.</li>
        </ul>
        <p className="mt-3">These restrictions do not limit configuring the Software or using it to create, edit, run, or distribute your own projects and client work as allowed in section 2. They do not restrict the npm registry&rsquo;s hosting, copying, or distribution of the official package as authorized by the Licensor under the registry&rsquo;s applicable terms. Rights that applicable law does not permit this license to restrict are unaffected.</p>
      </section>

      <section><h2>4. Third-party components</h2>
        <p>Third-party components retain their own licenses and notices. This license does not replace or restrict rights granted under those licenses. Applicable notices accompany the relevant components or their installed packages.</p>
      </section>

      <section><h2>5. Rynster Connect and other services</h2>
        <p>This license does not grant a license to Rynster Connect, its implementation, or any other separately offered software or hosted service. Rynster Connect remains proprietary and requires separate applicable terms for access and use. No Connect access, subscription, hosting, or pricing commitment is included with the free CLI license. Access to a private source repository, if provided separately, does not itself grant redistribution or other rights.</p>
      </section>

      <section><h2>6. Ownership and termination</h2>
        <p>The Licensor retains ownership of the Software and all rights not expressly granted here. No trademark rights are granted beyond truthful identification of the Software. This license terminates if you violate its terms; upon termination, you must stop using the Software and delete your copies, except copies you are legally required to retain. A separate agreement is required for any additional rights. These terms apply to this version; future versions or services may be offered under different terms.</p>
      </section>

      <section><h2>7. Disclaimer and limitation of liability</h2>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;, WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. THE LICENSOR DOES NOT PROMISE SUPPORT, UPDATES, AVAILABILITY, OR THAT THE SOFTWARE WILL BE SECURE OR ERROR-FREE.</p>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE LICENSOR SHALL NOT BE LIABLE FOR ANY DAMAGES OR OTHER LIABILITY ARISING FROM THE SOFTWARE OR ITS USE, INCLUDING LOSS OF DATA, PROFITS, OR BUSINESS, WHETHER IN CONTRACT, TORT, OR OTHERWISE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. NOTHING IN THIS LICENSE EXCLUDES LIABILITY OR RIGHTS THAT APPLICABLE LAW DOES NOT ALLOW TO BE EXCLUDED.</p>
      </section>

      <p>See also the <Link href="/security">security policy</Link>, <Link href="/privacy">privacy notice</Link>, and <Link href="/changelog">release notes</Link>. Licensing questions? Use the <Link href="/contact">contact form</Link>.</p>
    </div>
  </>;
}
