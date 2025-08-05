# Flask + Express on Kubernetes with Minikube

This project demonstrates deploying a **Flask backend** and an **Express frontend** in a **Kubernetes cluster locally using Minikube**.  
The frontend communicates with the backend and displays a response in the browser.

---

## Project Folder Structure

```
flask-express-k8s/
├── backend/                   # Flask backend
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/                  # Express frontend
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── k8s/                       # Kubernetes YAMLs
│   ├── flask-deployment.yaml
│   ├── flask-service.yaml
│   ├── express-deployment.yaml
│   └── express-service.yaml
│
└── README.md
```

---

## Prerequisites

Make sure you have the following installed on your machine:

-[Minikube](https://minikube.sigs.k8s.io/docs/start/)
-[kubectl](https://kubernetes.io/docs/tasks/tools/)
-[Docker](https://docs.docker.com/get-docker/)
---

## Steps to Run the Project

Follow these steps **after cloning the repo** and making sure the folder structure is in place.

---

### 1️ Start Minikube

```bash
minikube start
```

---

### 2️ Point Docker to Minikube’s Docker daemon

```bash
eval $(minikube docker-env)
```

---

### 3️ Build Docker Images

```bash
docker build -t flask-backend ./backend
docker build -t express-frontend ./frontend
```

---

### 4️ Apply Kubernetes Configurations

```bash
kubectl apply -f k8s/flask-deployment.yaml
kubectl apply -f k8s/flask-service.yaml
kubectl apply -f k8s/express-deployment.yaml
kubectl apply -f k8s/express-service.yaml
```

---

### 5️ Check Kubernetes Resources

```bash
kubectl get pods
kubectl get services
```

---

### 6️ Access the Frontend in Browser

```bash
minikube service express-service
```

You should see:

```
Frontend says: Hello from Flask backend!
```

---

##  Screenshots to Include for Submission

1. ✅ `kubectl get pods`
2. ✅ `kubectl get services`
3. ✅ Browser showing frontend output
4. ✅ (Optional) `kubectl describe pod flask-backend-xxxxx`

---

##  Notes

- Frontend uses the backend service name (`flask-service`) to access it within the cluster.
- No external registry used; images are built locally with Minikube's Docker daemon.

---

##  Additional Commands (optional)

```bash
# Check logs
kubectl logs -f <pod-name>

# Delete everything
kubectl delete -f k8s/
```

---

