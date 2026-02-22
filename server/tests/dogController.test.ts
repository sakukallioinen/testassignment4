import { describe, expect, test, vi } from "vitest"
import { getDogImage } from "../controllers/dogController"
import * as dogService from "../services/dogService"

const createMockResponse = () => {
  const res: any = {}
  res.status = vi.fn().mockReturnThis()
  res.json = vi.fn()
  return res
}

describe("dogController.getDogImage", () => {
  test("returns json with success true and data", async () => {
    const mockServiceResponse = {
      imageUrl: "https://images.dog.ceo/breeds/...",
      status: "success"
    }

    vi.spyOn(dogService, "getRandomDogImage")
      .mockResolvedValue(mockServiceResponse)

    const req: any = {}
    const res = createMockResponse()

    await getDogImage(req, res)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: mockServiceResponse
    })
  })
})