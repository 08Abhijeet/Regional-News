from transformers import pipeline

# Use a BERT-family model for summarization (DistilBART)
summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")

def summarize_text(text):
    words = text.split()
    input_length = len(words)
    # Calculate max_length as approximately half the input words, but not less than min_length
    max_summary_length = max(30, input_length // 2) 
    # Ensure max_summary_length does not exceed a reasonable upper bound for very long articles
    max_summary_length = min(max_summary_length, 400) # Capping at 400 tokens as a practical limit
    summary = summarizer(text, max_length=max_summary_length, min_length=30, do_sample=False)
    return summary[0]['summary_text']