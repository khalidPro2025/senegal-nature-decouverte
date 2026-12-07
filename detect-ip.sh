#!/bin/bash

IP=$(ip -4 route get 1.1.1.1 | awk '{for(i=1;i<=NF;i++) if($i=="src") {print $(i+1); exit}}')

if [ -z "$IP" ]; then
    echo "Impossible de détecter l'adresse IP."
    exit 1
fi

echo "LAN_IP=$IP" > .env

echo "Adresse IP détectée : $IP"
