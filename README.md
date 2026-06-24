# Spam Email Detector

A web-based machine learning application that classifies emails as **Spam** or **Ham** using the **Naive Bayes Classification Algorithm**. The project demonstrates the complete spam detection workflow, including text preprocessing, probability calculation, and prediction explanation through an interactive user interface.

## Features

- Spam and Ham email classification
- Naive Bayes algorithm implemented from scratch
- Spam probability and confidence score
- Word influence analysis for prediction transparency
- Interactive web interface for testing custom emails
- Sample emails for quick demonstration

## Technologies

- TypeScript
- React
- Vite
- HTML
- CSS
- Naive Bayes Machine Learning Algorithm

## Project Structure

```
Spam-Email-Detector-ML/
├── src/
├── public/
├── screenshots/
├── package.json
├── index.html
├── tsconfig.json
└── vite.config.ts
```

## Screenshots

### Home

![Home](screenshots/home.png)

### Spam Detection

![Spam Detection](screenshots/spam_prediction.png)

### Ham Detection

![Ham Detection](screenshots/ham_prediction.png)

## How It Works

1. The input email is tokenized into individual words.
2. The trained Naive Bayes model calculates word probabilities.
3. Laplace smoothing is applied to handle unseen words.
4. Posterior probabilities are computed for both Spam and Ham classes.
5. The class with the higher probability is selected as the prediction.
6. Influential words contributing to the prediction are displayed.

## Installation

```bash
npm install
npm run dev
```

## Future Improvements

- Train on larger datasets
- Support multiple machine learning algorithms
- Allow users to upload custom datasets
- Improve feature engineering and preprocessing

## Author

**Rakshana Srinivassan**

Machine Learning project demonstrating spam email classification using the Naive Bayes algorithm.
