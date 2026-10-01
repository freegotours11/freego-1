import "server-only"
import { createClient } from "@sanity/client"
import { apiVersion, dataset, projectId } from "./env"

const writeToken = process.env.SANITY_API_WRITE_TOKEN

export const writeClient =
  projectId && writeToken
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        useCdn: false,
        token: writeToken,
        perspective: "published",
      })
    : null
