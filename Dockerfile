FROM gcc:latest
RUN apt-get update && apt-get install -y cmake libgtest-dev
COPY . /usr/src/mytest
WORKDIR /usr/src/mytest
RUN mkdir -p build
WORKDIR /usr/src/mytest/build
RUN cmake .. && make
EXPOSE 5000
ENTRYPOINT ["./wolt_app"]