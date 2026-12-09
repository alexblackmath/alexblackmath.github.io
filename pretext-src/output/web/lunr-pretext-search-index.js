var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "Singularity",
  "level": "1",
  "url": "#Singularity",
  "type": "Article",
  "number": "",
  "title": "Math 2301 Day 25",
  "body": " Math 2301 Day 25       The Netflix Problem   Review  Consider the following Singular Value Decomposition:     What are the eigenvalues of ?  What are the eigenvalues of ?  Find an orthonormal eigenbasis for .  Find an orthonormal eigenbasis for .  Find a best rank approximation of .      Low Rank Matrix Completion  From the beginning of this class, we have been interested in the following problem: I am given a matrix with most entries unknown, and I want to find a good guess of those entries.  This is called the Netflix Contest Problem , because there was a 2006 contest to find the best algorithm for doing so for which Netflix offered a million dollar award (about 100 trillion dollars in today's money). The motivation from Netflix is prediction of what movies people would like. They get people's ratings on a small subset of movies in their library and want to predict people's ratings on other movies.  In today's class, we will do exactly that. We spent the semester building the tools to handle exactly this problem. Let's recall what we have done.  Vector Space Essentials building to rank-nullity  Eigenvectors and Orthogonality building to the spectral theorem  Singular Value Decomposition building to the Eckart–Young Theorem    Now finally, we want to solve this Netflix problem. The core idea is as follows: While data is high dimensional in practice, the relevant parts of data are remarkably low dimensional. When one applies PCA to a large data set, one finds that there are only a few relevant singular values and after that the singular values are small enough to be indistinguishable from noise. Then you remove those small singular values in your approximation of the data. In short, in practice, while the dimensions of real world matrices are large, they tend to be of low rank.  The beauty of low rank matrices is that less data is more informative. For example,    Consider the following matrix with secret entries: Suppose I tell you it is rank . What is the corresponding matrix?    It is completely determined by only a small subset of the entries.  For us, our goal is to find the best low rank approximation. For Netflix, they gave an explicit error measure called Root Mean Squared Error (RMSE) . Let . Then the Netflix problem is to minimize the RMSE: over all matrices of rank at most .  If , we know exactly how to do this, this is precisely which we know how to do exactly by the Eckart–Young Theorem.  In order to extend to this setting, we will apply the following modification. Here is the approach:  Start with with missing entries.  Fill in the missing entries with the mean of known entries in their columns.  Compute the best rank at most approximation.  Replace the known entries with their known values in the approximation.  Repeat.      Let be the result of the th iterate of this procedure. Then the RMSE of weakly decreases as increases.    The RMSE of is It is equivalent to say the following term is not increasing: which I will just call , the squared error.  Let be the matrix obtained from by replacing the entries in with the known entries from the data in the initial matrix . Then is the best rank at most approximation of by definition of the procedure. Since itself has rank at most , it follows that Equivalently, Note that, by how we constructed , Furthermore, Therefore, Thus, by how we defined , this means that the squared error does not increase at any step, and thus the RMSE does not increase at any step.    Therefore, this approach gives progressively better (or at least no worse) approximations. It's not necessarily the case that it converges to the optimum. This problem in general is hard. The approaches to get to an exact optimum use more sophisticated tools from convex optimization that are beyond the scope of this class, but this is an algorithm that does give an approach to answering this question.  For the remainder of class, let's actually do this on an example. Click the following link to access a spreadsheet in which we will generate and do this with some real data.    "
},
{
  "id": "sec-low-rank-completion-3",
  "level": "2",
  "url": "#sec-low-rank-completion-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Netflix Contest Problem "
},
{
  "id": "ex-rank-one-completion",
  "level": "2",
  "url": "#ex-rank-one-completion",
  "type": "Checkpoint",
  "number": "1.1",
  "title": "",
  "body": "  Consider the following matrix with secret entries: Suppose I tell you it is rank . What is the corresponding matrix?   "
},
{
  "id": "sec-low-rank-completion-9",
  "level": "2",
  "url": "#sec-low-rank-completion-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Root Mean Squared Error (RMSE) "
},
{
  "id": "thm-rmse-nonincreasing",
  "level": "2",
  "url": "#thm-rmse-nonincreasing",
  "type": "Theorem",
  "number": "1.2",
  "title": "",
  "body": "  Let be the result of the th iterate of this procedure. Then the RMSE of weakly decreases as increases.    The RMSE of is It is equivalent to say the following term is not increasing: which I will just call , the squared error.  Let be the matrix obtained from by replacing the entries in with the known entries from the data in the initial matrix . Then is the best rank at most approximation of by definition of the procedure. Since itself has rank at most , it follows that Equivalently, Note that, by how we constructed , Furthermore, Therefore, Thus, by how we defined , this means that the squared error does not increase at any step, and thus the RMSE does not increase at any step.   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
