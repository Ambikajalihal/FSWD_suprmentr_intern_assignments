# 🌐 Internet Explorer – Client-Server Architecture

## 1. Introduction

The Internet is one of the most important technologies in modern computing. It connects millions of devices around the world and allows users to access information, communicate, and perform various online activities. The functioning of the Internet is mainly based on a model known as Client–Server Architecture. This architecture enables communication between users and servers that store and deliver information.

Whenever a user opens a website using a browser, a series of processes take place in the background. These processes happen very quickly, usually within a few milliseconds. The user simply types a website address and presses Enter, but behind the scenes several technologies such as DNS, TCP/IP, HTTP/HTTPS, and server processing work together to display the webpage.

Understanding how the Internet works is essential for students of Computer Science and Information Technology. It helps in learning web development, networking concepts, and system design. In this assignment, we study the concept of client–server architecture and examine the detailed steps involved when a user opens a website in a browser.

---

## 2. Client–Server Architecture

Client–Server Architecture is a distributed computing model where multiple clients request services from a centralized server. The server processes the request and sends the required response back to the client.

In simple terms, a client is a device or application that requests information, while a server is a system that stores and provides that information. This architecture allows efficient sharing of resources and enables multiple users to access the same service simultaneously.

This model is widely used in web applications, online banking systems, email services, cloud computing platforms, and many other Internet-based technologies.

For example, when a user opens a website such as a search engine or social media platform, the browser sends a request to the server where the website is hosted. The server processes the request, retrieves the required files or data, and sends them back to the browser, which then displays the webpage.

## Client–Server Architecture Diagram

![Client Architecture](client-architecture.png)


---

## 3. Components of Client–Server Architecture

### 3.1 Client

A client is a computer system or software application that requests services from a server. In the context of the Internet, a web browser acts as a client.

Examples of clients include:

* Web browsers such as Chrome, Edge, or Firefox
* Mobile applications
* Desktop applications that access online services

The client sends requests to the server and receives responses. It is also responsible for displaying the content received from the server in a user-friendly format.

---

### 3.2 Server

A server is a powerful computer that provides services, resources, or data to clients over a network. Servers are designed to handle multiple requests simultaneously and deliver responses efficiently.

Types of servers include:

* Web servers (Apache, Nginx)
* Application servers
* Database servers
* Mail servers

In the context of websites, the server stores files such as HTML, CSS, JavaScript, images, and databases. When a request is received from the client, the server processes the request and sends the required resources back to the client.

---

### 3.3 Communication Protocol

Communication between the client and server happens through specific protocols. The most common protocols used on the Internet are HTTP and HTTPS.

HTTP stands for HyperText Transfer Protocol and is used to transfer web pages between clients and servers.

HTTPS is the secure version of HTTP. It uses encryption technologies such as SSL/TLS to protect the data transmitted between the client and server. This ensures that sensitive information such as passwords, banking details, and personal data remain secure.

---

### 3.4 Database

A database is a structured system used to store and manage data. Many modern websites rely on databases to store user information, application data, and dynamic content.

Examples of databases include:

* MySQL
* PostgreSQL
* MongoDB

When a user performs an action such as searching for information or logging into a website, the server may retrieve data from the database and include it in the response sent to the client.

---

## 4. Features of Client–Server Architecture

Client–Server architecture offers several advantages that make it widely used in modern computing systems.

* Centralized Management
* Improved Security
* Scalability
* Resource Sharing
* Easy Maintenance

---

## 5. What Happens When You Open a Website

### Step 1 – Entering the URL

The user types a website address such as:

```
https://www.google.com
```

This address is known as a URL (Uniform Resource Locator). It specifies the location of the website on the Internet.

---

### Step 2 – DNS Resolution

Computers communicate using numerical IP addresses rather than domain names. Therefore, the domain name must be converted into an IP address.

Example:

```
www.google.com → 142.250.183.14
```

---

### Step 3 – Establishing a TCP Connection

After obtaining the IP address, the browser establishes a connection with the server using TCP.

Three-way handshake:

* SYN
* SYN-ACK
* ACK

---

### Step 4 – SSL/TLS Handshake

If the website uses HTTPS, a secure connection is established using SSL/TLS encryption.

---

### Step 5 – Sending the HTTP Request

Example request:

```
GET / HTTP/1.1
Host: www.google.com
```

---

### Step 6 – Server Processing

The server processes the request by:

* Retrieving files
* Running backend code
* Accessing database

---

### Step 7 – Sending the HTTP Response

Example response:

```
HTTP/1.1 200 OK
Content-Type: text/html
```

---

## 6. Common HTTP Status Codes

| Code | Meaning               |
| ---- | --------------------- |
| 200  | OK                    |
| 301  | Moved Permanently     |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 404  | Not Found             |
| 500  | Internal Server Error |

---

## 7. Browser Rendering Process

* Parsing HTML
* Building DOM
* Applying CSS
* Executing JavaScript
* Rendering webpage

---

## 8. Flow Diagram of Website Opening

👉 Add your diagram image in the same folder and name it:

diagram.png

Then it will display here:

## Website Opening Flow Diagram

![Website Flow](website-flow.png)

---

## 9. Conclusion

Client–Server Architecture forms the backbone of the Internet and modern web applications. It enables communication between users and servers through protocols such as HTTP and HTTPS.

When a user opens a website, multiple processes occur in the background, including DNS resolution, TCP connection, secure encryption, HTTP request–response exchange, and browser rendering.

Understanding these concepts helps students gain deeper knowledge of networking and web technologies.
