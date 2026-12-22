---
title: "An SBOM is an inventory, not a clean bill of health."
description: "How component identity, build scope, and advisory matching turn an SBOM into a useful input for vulnerability management."
---

An image gets an SBOM attached to its release. A scanner reports no findings. Someone asks whether that means the image is safe.

Before answering, check what the SBOM describes and which of its components the scanner could actually evaluate.

An inventory and an advisory lookup are different pieces of evidence. Neither becomes complete merely because both produced valid JSON.

## What is in the inventory?

An SBOM, or Software Bill of Materials, records software components and can describe their versions, identifiers, relationships, and other metadata. CycloneDX and SPDX are established formats for exchanging that information.

Its usefulness depends on how it was generated. An inventory from a dependency lockfile can include development dependencies that aren't shipped. An inventory taken from an image may find installed OS packages but miss statically linked application libraries. A multi-stage build can leave compilers in the builder and exclude them from the final image.

Keep the build and artifact identity with the SBOM. For containers, an image digest is a better anchor than a mutable tag. Record which platform was inventoried for a multi-platform image.

## Names aren't enough to identify packages

An illustrative CycloneDX component might include:

```json
{
  "type": "library",
  "name": "example-parser",
  "version": "1.2.3",
  "purl": "pkg:cargo/example-parser@1.2.3"
}
```

This is a made-up package, not a finding or a full SBOM. The package URL adds ecosystem identity: a Cargo crate and a package with the same name in another ecosystem are not interchangeable.

Private registries, forks, missing versions, and conflicting identifiers need explicit handling. Querying the public package under an assumed name can give a reassuring answer about the wrong software.

## Where a scanner enters the picture

A scanner takes supported component identities, consults advisory data, and reports applicable known records. It also needs to account for the components it couldn't interpret.

Dockscan makes this distinction explicit: its CycloneDX mode queries OSV for supported, unqualified Cargo package URLs. Other ecosystems and unsupported component identities are reported as skipped, not clean. Accepting CycloneDX doesn't mean supporting every ecosystem represented in the format.

For a report with 120 components, "20 scanned, 100 unsupported, no matches" must not collapse into "image passed." Even complete processing within a declared scope doesn't prove the original inventory was complete.

A lookup failure is a third outcome. It isn't the same as a successful lookup returning no known advisories.

## A match still needs investigation

Finding an affected package version establishes a reason to review it. It doesn't by itself prove the application executes the affected code path. Conversely, not having reachability evidence is not a reason to dismiss a match.

Read the advisory, identify the consuming application, and check the available remediation. An advisory's fixed-version boundary is not a tested upgrade plan for your dependency graph.

If a team records a "not affected" decision, keep the justification, affected artifact, owner, and review trigger. A VEX statement can communicate an assessment, but its existence isn't proof that the assessment is correct.

## Keep the inventory; repeat the lookup

New advisories can change the result for an unchanged image. Store the SBOM with its artifact, then reevaluate it as vulnerability data changes. Preserve the scanner version, source data provenance, lookup time, and coverage alongside the result.

Also review where queries go. An online lookup can disclose package names and versions. That may matter for private dependencies even when no source code is uploaded.

The [CycloneDX SBOM overview](https://cyclonedx.org/capabilities/sbom/), [Package URL specification](https://github.com/package-url/purl-spec), and [OSV API](https://google.github.io/osv.dev/api/) describe the building blocks. The [Dockscan guide](https://alejandrosanchezacosta.com/dockscan/) and [source documentation](https://github.com/asancheza/dockscan) explain the MVP's supported inputs, online-query consent, and coverage limits.
