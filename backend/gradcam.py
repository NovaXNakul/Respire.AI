import numpy as np
import cv2
import tensorflow as tf

def get_gradcam(model, img_array, last_conv_layer_name="conv2d_2"):

    # 🔥 Ensure model is built
    model(img_array)

    # ✅ Correct way (NO duplicate input layer)
    grad_model = tf.keras.models.Model(
        inputs=model.input,
        outputs=[
            model.get_layer(last_conv_layer_name).output,
            model.output
        ]
    )

    with tf.GradientTape() as tape:
        conv_outputs, predictions = grad_model(img_array)
        class_idx = tf.argmax(predictions[0])
        loss = predictions[:, class_idx]

    grads = tape.gradient(loss, conv_outputs)

    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))
    conv_outputs = conv_outputs[0]

    heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)

    heatmap = np.maximum(heatmap, 0)

    if np.max(heatmap) != 0:
        heatmap /= np.max(heatmap)

    heatmap = heatmap.numpy()

    # Resize + color
    heatmap = cv2.resize(heatmap, (128, 128))
    heatmap = np.uint8(255 * heatmap)
    heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

    # Overlay
    original_img = img_array[0]
    original_img = np.uint8(255 * original_img)

    result = cv2.addWeighted(original_img, 0.6, heatmap, 0.4, 0)

    return result