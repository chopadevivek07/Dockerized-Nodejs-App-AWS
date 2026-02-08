# 🚀 Dockerized Node.js Application Deployed on AWS EC2

This project demonstrates an **end-to-end DevOps workflow** where a Node.js application is first **containerized using Docker** and then **deployed on AWS EC2**.

The goal of this project is to understand Docker fundamentals and real-world cloud deployment.

---

## 📌 Project Overview
A simple Node.js application was packaged into a Docker container and deployed on a cloud server.  
The application is accessible via a browser using the EC2 public IP.

This project is divided into **two practical tasks**, combined into **one complete DevOps project**.

---

## 🛠️ Technologies Used
- Node.js
- Docker
- AWS EC2
- Linux

---

## 🎯 Project Tasks

### ✅ Task 1: Dockerize the Application
In this task, the application was containerized using Docker.

- Created a simple Node.js application
- Wrote a **Dockerfile** to define the runtime environment
- Built a Docker image using `docker build`
- Ran the application inside a Docker container
- Used **Docker port mapping** to expose the application
- Verified the containerized application via browser output  
  (**Hello from Docker 🚀**)

This task helped in understanding Docker images, containers, and port mapping.

## 📸 Screenshots
![](/img/Screenshot%20(1085).png)
![](/img/Screenshot%20(1086).png)
![](/img/Screenshot%20(1087).png)
![](/img/Screenshot%20(1088).png)


---

### ✅ Task 2: Deploy the Dockerized Application on AWS EC2
In this task, the same Docker container was deployed on the cloud.

- Launched an AWS EC2 instance
- Installed Docker on the EC2 server
- Deployed the Docker container on EC2
- Configured the security group to allow application traffic
- Accessed the application using the **EC2 public IP and port**

This task demonstrated how Dockerized applications can be deployed in real-world cloud environments.

---

## 🐳 Dockerfile
```dockerfile
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]

```
## ▶️ How to Run the Project
### Build Docker Image -
```
docker build -t node-docker-app .

```
### Run Docker Container -
```
docker run -d -p 3000:3000 --name node-container node-docker-app

```
## 🌐 Application Access
```
http://<EC2-PUBLIC-IP>:3000
```
## 📸 Screenshots

![](/img/Screenshot%20(1089).png)
![](/img/Screenshot%20(1090).png)
![](/img/Screenshot%20(1091).png)
![](/img/Screenshot%20(1093).png)
![](/img/Screenshot%20(1094).png)

---
## 🎓 Learning Outcomes

- Understood Docker image and container lifecycle

- Learned how to containerize applications

- Gained hands-on experience deploying Dockerized apps on AWS

- Improved understanding of real-world DevOps workflows

---

## 👨‍💻 Author

### Vivek Chopade

**Aspiring DevOps Engineer 🚀**