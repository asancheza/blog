---
title: "Scan the image you deploy, not the tag you remember."
description: "Tie container scan evidence to an immutable artifact and platform instead of a mutable image name."
---

CI scans `catalog:release`. A deployment pulls `catalog:release` a few hours later. If the tag moved in between, those steps may have used different images.

The scan can be perfectly accurate and still tell you nothing about the artifact now running.

## Keep an artifact identity through the pipeline

Build the image, publish it, and record the registry-provided digest. Attach the scan and SBOM to that identity. Deploy the approved artifact by digest rather than looking the tag up again.

For multi-platform images, distinguish the index digest from the platform-specific image manifest. Record which OS and architecture were scanned. Scanning the local ARM64 image doesn't establish the contents of the AMD64 variant.

A digest identifies content; it doesn't establish who built it or whether you trust them. Provenance and signature verification are separate controls.

## Source dependencies aren't the final filesystem

Consider a multi-stage build that compiles a Rust application, then copies the binary into an Alpine runtime image.

The builder's compiler packages may be absent from the runtime. The runtime has its own OS packages. The copied binary may contain statically linked Cargo dependencies that aren't represented in Alpine's package database.

You need to know which inventory each scan consumes. A source SBOM is useful, but it isn't automatically an inventory of everything in the deployed image.

Scanning a Dockerfile is another distinct check. It can flag configuration choices without establishing which package versions a build eventually installs.

## What Dockscan's image mode inspects

Dockscan's current image mode resolves a local Docker image ID, creates a stopped container, and exports its merged filesystem. It never starts the target container.

From a built checkout, an example invocation is:

```sh
./target/release/dockscan image alpine:3.22 --pull --format json
```

Here the tag is for demonstration. `--pull` explicitly contacts the registry; without it the image must already exist locally. For a release check, use the exact approved image identity and verify the selected platform.

Image mode currently supports stable Alpine 3.x OS package metadata. It doesn't discover every language dependency embedded in a binary. Cargo SBOM scanning is a separate mode with separate coverage.

Docker daemon access is privileged. Filesystem export can also require substantial temporary disk space. "Doesn't execute the image" shouldn't be read as "needs no operational precautions."

## An export isn't an image archive

The daemon-free input is a root filesystem TAR produced by `docker export`. A `docker save` archive or OCI image-layout TAR contains a different structure and isn't a substitute.

This matters because image layers include history. A package removed in a later layer shouldn't accidentally be counted as installed in the final runtime filesystem. Inspecting secrets retained in old layers is a different task.

Mounted volume contents aren't part of Dockscan's image inventory. An application that loads code from a runtime volume has a coverage gap relative to its complete running environment.

## Keep enough evidence to repeat the decision

Retain the digest and platform, SBOM, scanner version, advisory source details, findings, and coverage limitations. After remediation, build a new artifact and check that one. Editing a Dockerfile or moving a tag doesn't update an existing deployed image.

If you cannot connect the scan result to the artifact that was deployed, record the result as unverified for that deployment.

The [Dockscan guide](https://alejandrosanchezacosta.com/dockscan/) and [repository documentation](https://github.com/asancheza/dockscan) describe its separate Dockerfile, Cargo SBOM, and Alpine filesystem checks.
