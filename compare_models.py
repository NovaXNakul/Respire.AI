import tensorflow as tf

# Load models
cnn_model = tf.keras.models.load_model("cnn_model.h5")
eff_model = tf.keras.models.load_model("efficientnet_model.h5")

# Data (same validation set)
from tensorflow.keras.preprocessing.image import ImageDataGenerator

datagen = ImageDataGenerator(rescale=1./255, validation_split=0.2)

val = datagen.flow_from_directory(
    "dataset",
    target_size=(224,224),
    batch_size=32,
    class_mode='categorical',
    subset='validation'
)

# Evaluate
cnn_loss, cnn_acc = cnn_model.evaluate(val)
eff_loss, eff_acc = eff_model.evaluate(val)

print("\n===== MODEL COMPARISON =====")
print(f"CNN Accuracy: {cnn_acc:.4f}")
print(f"EfficientNet Accuracy: {eff_acc:.4f}")

if eff_acc > cnn_acc:
    print("✅ EfficientNet performs better")
else:
    print("⚠️ CNN performs better")