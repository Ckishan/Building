import tensorflow as tf

MODEL_PATH = "../models/defect_classifier.h5"

model = tf.keras.models.load_model(MODEL_PATH)
