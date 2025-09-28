import React, { Component } from 'react';
import ProductCard from './ProductCard';

// Advanced Class Component with comprehensive lifecycle methods
class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      error: null,
      sortBy: 'name',
      filterCategory: 'all',
      searchTerm: ''
    };
  }

  componentDidMount() {
    console.log('ProductList: Component mounted - initializing data fetch');
    this.simulateDataFetch();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.sortBy !== this.state.sortBy || 
        prevState.filterCategory !== this.state.filterCategory ||
        prevState.searchTerm !== this.state.searchTerm) {
      console.log('ProductList: Filters changed, re-rendering product list');
    }
  }

  componentWillUnmount() {
    console.log('ProductList: Component will unmount - cleaning up');
    if (this.fetchTimeout) {
      clearTimeout(this.fetchTimeout);
    }
  }

  simulateDataFetch = () => {
    this.fetchTimeout = setTimeout(() => {
      this.setState({ 
        isLoading: false,
        error: null 
      });
      console.log('ProductList: Data fetch completed successfully');
    }, 1500);
  }

  handleSortChange = (e) => {
    this.setState({ sortBy: e.target.value });
  }

  handleFilterChange = (e) => {
    this.setState({ filterCategory: e.target.value });
  }

  handleSearchChange = (e) => {
    this.setState({ searchTerm: e.target.value });
  }

  getFilteredAndSortedProducts = () => {
    let filtered = [...this.props.products];

    // Filter by category
    if (this.state.filterCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === this.state.filterCategory.toLowerCase()
      );
    }

    // Filter by search term
    if (this.state.searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(this.state.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.state.searchTerm.toLowerCase())
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (this.state.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }

  render() {
    const { onAddToCart, onToggleFavorite, favorites } = this.props;
    const { isLoading, error, sortBy, filterCategory, searchTerm } = this.state;

    if (isLoading) {
      return (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-container">
          <p>Error loading products: {error}</p>
          <button onClick={this.simulateDataFetch}>Retry</button>
        </div>
      );
    }

    const filteredProducts = this.getFilteredAndSortedProducts();
    const categories = ['all', ...new Set(this.props.products.map(p => p.category))];

    return (
      <React.Fragment>
        <div className="product-controls">
          <h2>Product Catalog ({filteredProducts.length} items)</h2>
          <div className="react-label">📍 Virtual DOM + Props + JSX</div>
          
          <div className="controls-row">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={this.handleSearchChange}
                className="search-input"
              />
            </div>
            
            <div className="filter-controls">
              <select 
                value={filterCategory} 
                onChange={this.handleFilterChange}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              
              <select 
                value={sortBy} 
                onChange={this.handleSortChange}
                className="sort-select"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites.includes(product.id)}
              />
            ))
          ) : (
            <div className="no-products">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default ProductList;