import pandas as pd

fake = pd.read_csv("../data/Fake.csv")
true = pd.read_csv("../data/True.csv")

fake["label"] = "FAKE"
true["label"] = "REAL"

data = pd.concat([fake, true], ignore_index=True)

# Use only text column
final = data[["text", "label"]]

final.to_csv("../data/fake_news.csv", index=False)

print("Dataset prepared:", final.shape)
print(final["label"].value_counts())
