import React, { useEffect, useState} from 'react'
import NewsItem from './NewsItem'
import Spinner from './spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';


const News=(props)=> {
   const [articles, setArticles]=useState([]);
   const[loading, setLoading]=useState(false);
   const [page, setPage]=useState(1);
   const [totalResults, setTotalResults]=useState(0);

  const updateNews= async ()=> {
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pagesize=${props.pagesize}`;
    setLoading(true);
    let data = await fetch(url);
    let pasedData = await data.json();
    setArticles(pasedData.articles);
    setTotalResults(pasedData.totalResults);
    setLoading(false);
   
    

  }
  useEffect(() => {
    
    updateNews();
    
  },[]);
  

  const fetchMoreData = async () => {
    setPage(page+1);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pagesize=${props.pagesize}`;
    setLoading(true);
    let data = await fetch(url);
    let pasedData = await data.json();
    setArticles(articles.concat(pasedData.articles));
    setTotalResults(pasedData.totalResults);
    setLoading(false);
 
  };
const  capitalizeFirstLetter=(str)=> {
  return str[0].toUpperCase() + str.slice(1);
}


    return (

      <>

        <h1 className="text-center " style={{marginTop:"70px"}}>News Daily-Top {capitalizeFirstLetter(props.category)} Headlines</h1>
       
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length != totalResults}
          loader={loading && <Spinner />}
        >
          
          <div className="container">
          <div className="row" >
            {articles.map((element,index) => {
              return <div className="col-md-4" key={index}><NewsItem title={element.title ? element.title.slice(0, 45) : ""} description={element.description ? element.description.slice(0, 88) : " "} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author ? element.author : "Unknown"} date={element.publishedAt ? element.publishedAt : "Unknown"} /></div>
            })}


          </div>
          </div>
        
        </InfiniteScroll>

      </>
    )
 
}
News.defaultProps = {
    country: 'us',
    pagesize: 8,
    category: 'general'
  }
News.propTypes = {
    country: PropTypes.string,
    pagesize: PropTypes.number,
    category: PropTypes.string
  }

export default News 
