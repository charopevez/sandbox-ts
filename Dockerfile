FROM node:22-bookworm

RUN apt-get update && apt-get install -y \
    git \
    curl \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# node image already has user 'node' with uid/gid 1000
# just create vscode as alias
RUN useradd -m -s /bin/bash -G node vscode || true

WORKDIR /workspace