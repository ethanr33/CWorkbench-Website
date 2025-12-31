
FROM node:22-trixie

WORKDIR /home

COPY . .

RUN npm run build-frontend 
RUN npm run build-backend

RUN apt-get update && \
    apt-get install -y sudo curl wget g++-13 git nasm && \
    wget https://github.com/Kitware/CMake/releases/download/v3.31.0/cmake-3.31.0-linux-x86_64.sh && \ 
    chmod +x cmake-3.31.0-linux-x86_64.sh

RUN sudo ./cmake-3.31.0-linux-x86_64.sh --prefix=/usr/local --skip-license

RUN cd backend && mkdir tmp
RUN cd backend && git clone https://github.com/ethanr33/CWorkbench-compiler.git

RUN cd backend/CWorkbench-compiler && ./build.sh

CMD ["npm", "run", "start"]