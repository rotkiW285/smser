# SMSer

A simple Node.js API that redirects users to their default SMS application with a pre-filled message.

## Features
- GET endpoint to generate SMS links
- Redirects to `sms:{receiver}?body={body}`
- Ready for deployment (Docker)

## Usage

### Local
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open in browser:
   - [http://localhost:3000/sms?receiver=4949&body=ABCD](http://localhost:3000/sms?receiver=4949&body=ABCD)

### Docker
```bash
docker-compose up -d
```

## API
- `GET /sms?receiver={number}&body={text}`
  - Example: `/sms?receiver=4949&body=ABCD`
  - Redirects to the default SMS app with the message ready to send

## Example
```
GET /sms?receiver=4949&body=Hello%20World
```

## License
MIT