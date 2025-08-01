FROM ubuntu:24.10
RUN apt update
RUN apt install curl -y
RUN apt install nodejs -y
RUN apt install npm -y


