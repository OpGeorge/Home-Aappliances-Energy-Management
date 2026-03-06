FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY monitoring-0.0.1-SNAPSHOT.jar app.jar
COPY application.properties /app/application.properties
EXPOSE 8082
ENTRYPOINT ["java","-jar","app.jar"]