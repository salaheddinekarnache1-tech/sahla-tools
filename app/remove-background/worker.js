
import { pipeline, env } from "@huggingface/transformers";

env.allowLocalModels = false;

let removerPromise = null;

async function getRemover() {
  if (!removerPromise) {
    removerPromise = pipeline(
      "background-removal",
      "Xenova/modnet",
      {
        dtype: "fp32",
        progress_callback: (info) => {
          self.postMessage({
            type: "model-progress",
            info: {
              status: info.status,
              progress: info.progress,
              file: info.file,
            },
          });
        },
      }
    ).catch((error) => {
      removerPromise = null;
      throw error;
    });
  }

  return removerPromise;
}

self.addEventListener("message", async (event) => {
  const { type, id, file } = event.data;

  if (type !== "remove") return;

  try {
    self.postMessage({
      type: "image-start",
      id,
    });

    const remover = await getRemover();

    self.postMessage({
      type: "model-ready",
    });

    // Process the uploaded image locally.
    const output = await remover(file);

    // IMPORTANT:
    // The current API may return one RawImage
    // or an array of RawImage objects.
    const result = Array.isArray(output)
      ? output[0]
      : output;

    if (
      !result ||
      !result.data ||
      !result.width ||
      !result.height
    ) {
      throw new Error(
        "لم يرجع النموذج صورة صالحة. تحقق من إصدار المكتبة."
      );
    }

    if (result.channels !== 4) {
      throw new Error(
        `صيغة الصورة الناتجة غير متوقعة: ${result.channels} قنوات بدلاً من 4.`
      );
    }

    const pixels = new Uint8ClampedArray(result.data);

    self.postMessage(
      {
        type: "result",
        id,
        width: result.width,
        height: result.height,
        pixels,
      },
      [pixels.buffer]
    );

  } catch (error) {
    console.error("Background removal error:", error);

    self.postMessage({
      type: "error",
      id,
      message:
        error instanceof Error
          ? error.message
          : "حدث خطأ غير معروف أثناء إزالة الخلفية.",
    });
  }
});
