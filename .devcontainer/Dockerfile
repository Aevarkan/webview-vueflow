FROM mcr.microsoft.com/devcontainers/javascript-node:22

# Create vscode user for DevPod
RUN useradd -m -u 1001 -s /bin/bash vscode \
    && echo "vscode ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

# Set workspace folder permissions
RUN mkdir -p /workspaces && chown -R vscode:vscode /workspaces

USER vscode
WORKDIR /workspaces
