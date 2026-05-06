
# Stage 1: Build stage (Using JDK to compile)
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app

# Copy only the pom first to cache dependencies
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy source and build
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Run stage
FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app

# Use a wildcard to be safe with the filename, or ensure it matches pom.xml
COPY --from=build /app/target/GamersLoopland-1.0.0.jar app.jar

# Render/Railway often use port 10000, but it's safer to use the PORT env variable
EXPOSE 10000
ENTRYPOINT ["java", "-Xmx512m", "-jar", "app.jar"]
