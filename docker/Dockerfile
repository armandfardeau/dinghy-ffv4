FROM debian:trixie-slim

ARG TARGETARCH
ARG HUGO_VERSION=0.173.2
ARG SASS_VERSION=1.108.2

RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl git \
    && rm -rf /var/lib/apt/lists/* \
    && git config --system --add safe.directory /src

RUN set -eu; \
    case "$TARGETARCH" in \
      amd64) sass_arch=x64; \
        hugo_sha=39c0e752107a8c38249cc44d5202c702b449a691619f977c4d011bec052c8d02; \
        sass_sha=32d2eb5b83cbc180fce9657ff3c57401a9006c59eccfe0bfdde0aa755a66d42f ;; \
      arm64) sass_arch=arm64; \
        hugo_sha=403364b52817f753c4e14915b3f847e6ec4ece5c8628b21b8801c0cf1f7c7048; \
        sass_sha=1c7a587c81467e8f7551d71e5d62845b53270033c5cc3d36aa8fa07330a5d2a9 ;; \
      *) exit 1 ;; \
    esac; \
    curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-${TARGETARCH}.tar.gz" -o hugo.tar.gz; \
    curl -fsSL "https://github.com/sass/dart-sass/releases/download/${SASS_VERSION}/dart-sass-${SASS_VERSION}-linux-${sass_arch}.tar.gz" -o sass.tar.gz; \
    echo "$hugo_sha  hugo.tar.gz" | sha256sum -c -; \
    echo "$sass_sha  sass.tar.gz" | sha256sum -c -; \
    tar -xzf hugo.tar.gz -C /usr/local/bin hugo; \
    tar -xzf sass.tar.gz -C /opt; \
    rm hugo.tar.gz sass.tar.gz

ENV PATH="/opt/dart-sass:${PATH}"
WORKDIR /src
ENTRYPOINT ["hugo"]
