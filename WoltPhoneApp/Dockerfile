# Expo / React Native Metro bundler for WoltPhoneApp.
#
# This container runs the Expo dev server so we does NOT need Node
# installed. The app itself is opened on:
#   - a physical phone via the Expo Go app (scan the QR shown in the logs), or
#   - an emulator running on the host (open the exp://10.0.2.2:8081 URL).
#
# The advertised host + backend IP are injected at runtime via env vars.
FROM node:20-slim

# git is occasionally needed by Expo/Metro tooling
RUN apt-get update && apt-get install -y --no-install-recommends git \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the source
COPY . .

# Metro bundler + Expo dev server ports
EXPOSE 8081 19000 19001 19002

# EXPO_EXTRA_FLAGS lets the us switch to tunnel mode.
CMD ["sh", "-c", "npx expo start --port 8081 $EXPO_EXTRA_FLAGS"]
