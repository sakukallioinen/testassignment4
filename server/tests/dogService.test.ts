import { describe, expect, test, vi, beforeEach } from "vitest"
import { getRandomDogImage } from "../services/dogService"

describe("dogService.getRandomDogImage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  test("Returns image url and success", async () => {
    const mockData = {
      message: "https://images.dog.ceo/breeds/...",
      status: "success"
    }

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData
    } as any)

    const result = await getRandomDogImage()

    expect(result.imageUrl).toBe(mockData.message)
    expect(result.status).toBe("success")
    expect(fetch).toHaveBeenCalledOnce()
  })

  test("Throws error when api call fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    } as any)

    await expect(getRandomDogImage()).rejects.toThrow()
  })
})
