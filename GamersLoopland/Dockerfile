



# Build stage
FROM maven:3.9.11-eclipse-temurin-21-jre-alpine AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY --from=build /app/target/GamersLoopland-1.0.0.jar app.jar

EXPOSE 10000
ENTRYPOINT ["java","-jar","app.jar"]

