terraform {
  required_providers {
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.45.0"
    }
  }
  required_version = ">= 1.0.0"
}

provider "hcloud" {
  token = var.hcloud_token
}

resource "hcloud_ssh_key" "default" {
  name       = "default-key"
  public_key = file(var.ssh_public_key_path)
}

resource "hcloud_firewall" "default" {
  name = "default-firewall"
  
  rule {
    direction  = "in"
    protocol   = "tcp"
    port       = "22"
    source_ips = var.allowed_ssh_ips
  }
  
  rule {
    direction  = "in"
    protocol   = "tcp"
    port       = "80"
    source_ips = ["0.0.0.0/0", "::/0"]
  }
  
  rule {
    direction  = "in"
    protocol   = "tcp"
    port       = "443"
    source_ips = ["0.0.0.0/0", "::/0"]
  }
  
  # Allow ICMP (ping)
  rule {
    direction  = "in"
    protocol   = "icmp"
    source_ips = ["0.0.0.0/0", "::/0"]
  }
}

resource "hcloud_server" "devops_server" {
  name         = var.server_name
  server_type  = "cax41"
  image        = "ubuntu-22.04"
  location     = "hel1"
  firewall_ids = [hcloud_firewall.default.id]
  ssh_keys     = [hcloud_ssh_key.default.id]
  
  public_net {
    ipv4_enabled = true
    ipv6_enabled = true
  }
  
  user_data = <<-EOF
    #!/bin/bash
    # Initial server setup to prepare for Ansible
    apt-get update
    apt-get install -y python3 python3-pip
  EOF
  
  # Ensure the server is fully provisioned before outputting details
  connection {
    host        = self.ipv4_address
    type        = "ssh"
    user        = "root"
    private_key = file(var.ssh_private_key_path)
    timeout     = "2m"
  }
  
  provisioner "remote-exec" {
    inline = [
      "echo 'Server is ready for Ansible provisioning'"
    ]
  }
}

# Create a dedicated network
resource "hcloud_network" "swarm_network" {
  name     = "swarm-network"
  ip_range = "10.0.0.0/16"
}

resource "hcloud_network_subnet" "swarm_subnet" {
  network_id   = hcloud_network.swarm_network.id
  type         = "cloud"
  network_zone = "eu-central"
  ip_range     = "10.0.1.0/24"
}

resource "hcloud_server_network" "server_network" {
  server_id  = hcloud_server.devops_server.id
  network_id = hcloud_network.swarm_network.id
  ip         = "10.0.1.10"
}

# Output server details for Ansible
resource "local_file" "ansible_inventory" {
  content = templatefile("${path.module}/templates/inventory.tftpl", {
    server_ip = hcloud_server.devops_server.ipv4_address
  })
  filename = "../ansible/inventory.ini"
} 