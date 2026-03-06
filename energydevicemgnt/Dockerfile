FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY energydevicemgnt-0.0.1-SNAPSHOT.jar app.jar
COPY application.properties /app/application.properties
EXPOSE 8081
ENTRYPOINT ["java","-jar","app.jar"]