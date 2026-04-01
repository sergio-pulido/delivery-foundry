# Secure DevOps Infrastructure on Hetzner Cloud

This project provides an automated setup for a modern, secure DevOps infrastructure on Hetzner Cloud using Terraform for provisioning and Ansible for configuration. The infrastructure includes Docker Swarm orchestration with a comprehensive suite of services.

## Architecture

- **Server**: Hetzner Cloud CAX41 in Helsinki (16 vCPUs, 32GB RAM, 320GB NVMe)
- **Base OS**: Ubuntu 22.04 LTS
- **Orchestration**: Docker Swarm
- **Security**: SSH key authentication, UFW, Fail2Ban, CrowdSec
- **Services**:
  - Traefik (Reverse Proxy with Let's Encrypt integration)
  - Authentik (SSO with 2FA and GeoIP blocking)
  - Portainer (Docker Swarm management)
  - Sentry (Error monitoring)
  - Mailhog (Email testing)
  - MinIO (S3-compatible object storage)
  - n8n (Workflow automation)
  - Monitoring & Logging (Prometheus, Loki, Grafana, Falco, Vector, Zabbix)
  - HashiCorp Vault (Secrets management)
  - GitLab Runner (CI/CD integration)

## Prerequisites

- [Terraform](https://www.terraform.io/downloads.html) >= 1.0.0
- [Ansible](https://docs.ansible.com/ansible/latest/installation_guide/intro_installation.html) >= 2.15.0
- [Hetzner Cloud API token](https://docs.hetzner.com/cloud/api/getting-started/generating-api-token)
- SSH key pair (Ed25519 recommended)

## Setup Instructions

### 1. Prepare Configuration

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/secure-devops-infrastructure.git
   cd secure-devops-infrastructure
   ```

2. Create terraform.tfvars file:
   ```bash
   cp terraform/terraform.tfvars.example terraform/terraform.tfvars
   ```

3. Edit `terraform/terraform.tfvars` to add your Hetzner Cloud API token and SSH key paths:
   ```
   hcloud_token = "your_hetzner_cloud_api_token"
   ssh_public_key_path = "~/.ssh/id_ed25519.pub"
   ssh_private_key_path = "~/.ssh/id_ed25519"
   allowed_ssh_ips = ["your.ip.address/32"]
   server_name = "devops-server"
   ```

4. Edit `ansible/vars/main.yml` to configure services:
   - Update `domain_name` with your actual domain
   - Replace placeholder passwords with secure passwords
   - Configure other settings as needed

### 2. Provision Server with Terraform

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

Upon successful completion, Terraform will output the server IP address and SSH command.

### 3. Configure Server with Ansible

```bash
cd ../ansible
ansible-playbook -i inventory.ini playbook.yml
```

This will:
- Install and configure Docker
- Set up security measures
- Deploy all configured services

### 4. Access Services

Once deployed, services will be available at:

- Traefik Dashboard: https://traefik.yourdomain.com
- Portainer: https://portainer.yourdomain.com
- Authentik: https://auth.yourdomain.com
- Grafana: https://grafana.yourdomain.com
- MinIO: https://minio.yourdomain.com
- and others as configured

## GitLab CI/CD Integration

The included `.gitlab-ci.yml` file provides a pipeline for building, scanning, and deploying services to your infrastructure.

To use it:
1. Add your project to GitLab
2. Configure GitLab CI/CD variables:
   - `SERVER_IP`: Your server's IP address
   - `SSH_PRIVATE_KEY`: Your SSH private key (for deployment)
   - `WEBHOOK_URL`: Webhook URL for notifications (Slack/Discord)

## Security Features

- SSH key-only authentication
- Uncomplicated Firewall (UFW) with minimal open ports
- Fail2Ban for brute force protection
- CrowdSec for advanced threat detection
- Non-root container execution
- HTTPS with auto-renewing certificates
- Authentik for centralized authentication
- Container image scanning with Trivy

## Maintenance

### Backup Strategies

- Use Docker volumes for persistent data
- Consider setting up a backup solution using Duplicity or Restic
- MinIO can be used for backup storage

### Updating

1. Pull the latest changes from the repository
2. Update variables if necessary
3. Re-run the Ansible playbook:
   ```bash
   ansible-playbook -i inventory.ini playbook.yml
   ```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Hetzner Cloud for affordable and powerful servers
- All the open-source projects that make this infrastructure possible 