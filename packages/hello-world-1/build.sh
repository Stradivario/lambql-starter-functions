#!/bin/sh
cd ${SRC_PKG}

#npm install

#npx @gapi/gcli build -f ./src/main.ts -o index.js

# rm -rf node_modules
cp -r ${SRC_PKG} ${DEPLOY_PKG}
    