FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY chatmicroservice-0.0.1-SNAPSHOT.jar app.jar
COPY application.properties /app/application.properties
EXPOSE 8083
ENTRYPOINT ["java","-jar","app.jar"]