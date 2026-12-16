import { betterAuth } from 'better-auth'
import { MongoClient } from 'mongodb'
import { mongodbAdapter } from '@better-auth/mongo-adapter'

const client = new MongoClient(process.env.MONGO_DB_URI)
const db = client.db(process.env.AUTH_DB_NAME)

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [
    'http://localhost:3000',
    'https://www.abdusimpex.com',
    'https://abdusimpex.com',
  ],

  emailAndPassword: {
    enabled: true,
  },

  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    additionalFields: {
      role: {
        type: ['importer', 'exporter'],
        required: false,
        defaultValue: 'importer',
        input: true,
      },
    },
  },
})
