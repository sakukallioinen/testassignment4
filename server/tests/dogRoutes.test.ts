import { describe, expect, test, vi } from "vitest"
import request from "supertest"
import { app } from "../index"
import * as dogController from "../controllers/dogController"

describe("dogRoutes", () => {
  test("GET /api/dogs/random returns 200 and success true", async () => {
    const mockedImageUrl = "https://images.dog.ceo/breeds/"

    vi.spyOn(dogController, "getDogImage").mockImplementation(async (_req, res) => {
      res.json({ success: true, data: { imageUrl: mockedImageUrl } })
    })

    const response = await request(app).get("/api/dogs/random")

    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
    expect(response.body.data.imageUrl).toContain(mockedImageUrl)
  })
})