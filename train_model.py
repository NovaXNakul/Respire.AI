import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras import layers, models
from keras.callbacks import EarlyStopping
from sklearn.utils import class_weight
import numpy as np

# =========================
# DATA + AUGMENTATION
# =========================

train_datagen = ImageDataGenerator(
    rescale=1./255,
    validation_split=0.2,
    rotation_range=30,
    zoom_range=0.3,
    horizontal_flip=True,
    shear_range=0.2
)

train_data = train_datagen.flow_from_directory(
    "dataset",
    target_size=(128, 128),
    batch_size=16,
    class_mode='categorical',
    subset='training'
)

val_data = train_datagen.flow_from_directory(
    "dataset",
    target_size=(128, 128),
    batch_size=16,
    class_mode='categorical',
    subset='validation'
)

print("Class indices:", train_data.class_indices)

# =========================
# CLASS WEIGHTS
# =========================

class_weights = class_weight.compute_class_weight(
    class_weight='balanced',
    classes=np.unique(train_data.classes),
    y=train_data.classes
)

class_weights = dict(enumerate(class_weights))
print("Class Weights:", class_weights)

# =========================
# MODEL (IMPROVED CNN)
# =========================

model = models.Sequential([
    layers.Input(shape=(128, 128, 3)),

    layers.Conv2D(32, (3,3), activation='relu'),
    layers.MaxPooling2D(),

    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D(),

    layers.Conv2D(128, (3,3), activation='relu'),
    layers.MaxPooling2D(),

    layers.Flatten(),

    layers.Dense(128, activation='relu'),   # 🔥 increased capacity
    layers.Dropout(0.5),

    layers.Dense(3, activation='softmax')
])

# =========================
# COMPILE
# =========================

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',   # ✅ stable
    metrics=['accuracy']
)

# =========================
# EARLY STOPPING
# =========================

early_stop = EarlyStopping(
    monitor='val_loss',
    patience=5,
    restore_best_weights=True
)

# =========================
# TRAIN (15 EPOCH)
# =========================

history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=15,   # ✅ your requirement
    class_weight=class_weights,
    callbacks=[early_stop]
)

# =========================
# SAVE MODEL
# =========================

model.save("backend/lung_model.h5")
print("✅ Model saved successfully")