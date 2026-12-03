var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "Singularity",
  "level": "1",
  "url": "#Singularity",
  "type": "Article",
  "number": "",
  "title": "Math 2301 Homework 7",
  "body": " Math 2301 Homework 7       Singular Focus   Computations    Compute the singular value decomposition of       Show that the -norm of any orthogonal matrix is equal to .      Find the best rank approximation to the matrix:       Frobenius Norms  The Frobenius norm of an matrix is its norm if you treat it as a vector of length : We will understand the Frobenius norm of using the trace of the matrix. Namely, the trace of a matrix is the sum of its diagonal elements.    Show that       Let and be two matrices. Show that       Let be an matrix with nonzero singular values . Show that       "
},
{
  "id": "ex-svd-2x2",
  "level": "2",
  "url": "#ex-svd-2x2",
  "type": "Checkpoint",
  "number": "1.1",
  "title": "",
  "body": "  Compute the singular value decomposition of    "
},
{
  "id": "ex-orthogonal-norm",
  "level": "2",
  "url": "#ex-orthogonal-norm",
  "type": "Checkpoint",
  "number": "1.2",
  "title": "",
  "body": "  Show that the -norm of any orthogonal matrix is equal to .   "
},
{
  "id": "ex-rank-one-approx",
  "level": "2",
  "url": "#ex-rank-one-approx",
  "type": "Checkpoint",
  "number": "1.3",
  "title": "",
  "body": "  Find the best rank approximation to the matrix:    "
},
{
  "id": "sec-frobenius-2",
  "level": "2",
  "url": "#sec-frobenius-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Frobenius norm trace "
},
{
  "id": "ex-frobenius-trace",
  "level": "2",
  "url": "#ex-frobenius-trace",
  "type": "Checkpoint",
  "number": "1.4",
  "title": "",
  "body": "  Show that    "
},
{
  "id": "ex-trace-commutes",
  "level": "2",
  "url": "#ex-trace-commutes",
  "type": "Checkpoint",
  "number": "1.5",
  "title": "",
  "body": "  Let and be two matrices. Show that    "
},
{
  "id": "ex-frobenius-singular-values",
  "level": "2",
  "url": "#ex-frobenius-singular-values",
  "type": "Checkpoint",
  "number": "1.6",
  "title": "",
  "body": "  Let be an matrix with nonzero singular values . Show that    "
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
