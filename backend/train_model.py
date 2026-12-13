
"""Train a small starter scam-text classifier.
IMPORTANT: bundled examples are synthetic teaching examples, not a production dataset.
Replace/expand data/messages.csv with licensed, representative, labelled data before claiming accuracy.
"""
from pathlib import Path
import csv, sys, joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix
ROOT=Path(__file__).resolve().parent
DATA=ROOT/"data"/"messages.csv"
MODEL=ROOT/"models"/"message_model.joblib"
texts=[]; labels=[]
with DATA.open(encoding="utf-8",newline="") as f:
    for row in csv.DictReader(f):
        texts.append(row["text"]); labels.append(int(row["label"]))
if len(set(labels))<2 or len(texts)<10:
    raise SystemExit("Need at least 10 labelled examples and both classes.")
X_train,X_test,y_train,y_test=train_test_split(texts,labels,test_size=0.25,random_state=42,stratify=labels)
pipe=Pipeline([("tfidf",TfidfVectorizer(ngram_range=(1,2),min_df=1,strip_accents="unicode",sublinear_tf=True)),
               ("classifier",LogisticRegression(max_iter=1000,class_weight="balanced"))])
pipe.fit(X_train,y_train)
pred=pipe.predict(X_test)
print("Evaluation on held-out starter examples (not a production benchmark):")
print(classification_report(y_test,pred,target_names=["legitimate","scam-like"],zero_division=0))
print("Confusion matrix:\n",confusion_matrix(y_test,pred))
MODEL.parent.mkdir(parents=True,exist_ok=True); joblib.dump(pipe,MODEL)
print(f"Saved model: {MODEL}")
