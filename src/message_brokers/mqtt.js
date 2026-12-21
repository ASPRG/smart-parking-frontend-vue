import mqtt from 'mqtt'

// Web MQTT (WebSocket) RabbitMQ. Nilai diatur lewat .env.local (lihat .env.example).
const rmq = mqtt.connect(process.env.VUE_APP_MQTT_URL || 'ws://localhost:15675/ws', {
  username: process.env.VUE_APP_MQTT_USER,
  password: process.env.VUE_APP_MQTT_PASS,
  clientId: 'ParkingWeb-' + Math.random().toString(16).substr(2, 8),
  protocolId: 'MQTT',
  keepalive: 30
})

export default rmq
