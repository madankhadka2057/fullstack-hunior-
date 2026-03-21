import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFavourites, removeFavourite } from '../api/services';
import useAuthStore from '../store/authStore';
import { Link } from '@tanstack/react-router';
import toast from 'react-hot-toast';
import {
  HiOutlineHeart,
  HiOutlineBuildingOffice2,
  HiOutlineMapPin,
  HiOutlineTrash,
  HiOutlineCurrencyDollar,
  HiOutlineArrowRight,
} from 'react-icons/hi2';

const DashboardPage = () => {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  // TanStack Query – fetch favourites
  const {
    data: favouritesData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['favourites'],
    queryFn: getFavourites,
    staleTime: 1000 * 60,
  });

  // TanStack Query – remove favourite mutation
  const removeMutation = useMutation({
    mutationFn: removeFavourite,
    onSuccess: (data) => {
      toast.success(data.message || 'Removed from favourites');
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || 'Failed to remove favourite'
      );
    },
  });

  const handleRemove = (id) => {
    removeMutation.mutate(id);
  };

  const favourites = favouritesData?.data || [];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="dashboard-page">
      {/* Welcome section */}
      <div className="dashboard-header" id="dashboard-header">
        <div className="welcome-section">
          <div className="welcome-avatar">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="welcome-text">
            <h1>
              Welcome back, <span className="accent-text">{user?.name}</span>
            </h1>
            <p>
              Role: <span className="badge badge-role">{user?.role}</span> · 
              Here's your personalized dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Stats section */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--accent-soft)' }}>
            <HiOutlineHeart />
          </div>
          <div className="stat-info">
            <h3>{favourites.length}</h3>
            <p>Saved Properties</p>
          </div>
        </div>
        <div className="stat-card">
          <div
            className="stat-icon"
            style={{ background: 'rgba(52, 211, 153, 0.15)' }}
          >
            <HiOutlineCurrencyDollar style={{ color: '#34d399' }} />
          </div>
          <div className="stat-info">
            <h3>
              {favourites.length > 0
                ? formatPrice(
                    favourites.reduce((sum, f) => sum + f.propertyPrice, 0) /
                      favourites.length
                  )
                : '$0'}
            </h3>
            <p>Avg. Price</p>
          </div>
        </div>
        <div className="stat-card">
          <div
            className="stat-icon"
            style={{ background: 'rgba(96, 165, 250, 0.15)' }}
          >
            <HiOutlineBuildingOffice2 style={{ color: '#60a5fa' }} />
          </div>
          <div className="stat-info">
            <h3>8</h3>
            <p>Available Listings</p>
          </div>
        </div>
      </div>

      {/* Favourites section */}
      <div className="section-header">
        <div>
          <h2>
            <HiOutlineHeart /> My Favourites
          </h2>
          <p>Properties you've saved to your collection</p>
        </div>
        <Link to="/properties" className="btn btn-secondary" id="btn-browse">
          Browse Properties <HiOutlineArrowRight />
        </Link>
      </div>

      {isLoading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading your favourites...</p>
        </div>
      ) : isError ? (
        <div className="error-state" id="favourites-error">
          <p>❌ Failed to load favourites: {error?.message}</p>
        </div>
      ) : favourites.length === 0 ? (
        <div className="empty-state" id="favourites-empty">
          <div className="empty-icon">🏠</div>
          <h3>No favourites yet</h3>
          <p>
            Start exploring properties and save the ones you love to see them
            here.
          </p>
          <Link to="/properties" className="btn btn-primary">
            Explore Properties
          </Link>
        </div>
      ) : (
        <div className="favourites-grid" id="favourites-list">
          {favourites.map((fav) => (
            <div className="property-card" key={fav.id} id={`fav-${fav.id}`}>
              <div className="property-card-image">
                <img
                  src={
                    fav.propertyImage ||
                    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400'
                  }
                  alt={fav.propertyTitle}
                  loading="lazy"
                />
                <span className="property-type-badge">{fav.propertyType}</span>
                <button
                  className="btn-remove-fav"
                  onClick={() => handleRemove(fav.id)}
                  disabled={removeMutation.isPending}
                  title="Remove from favourites"
                  id={`btn-remove-${fav.id}`}
                >
                  <HiOutlineTrash />
                </button>
              </div>
              <div className="property-card-body">
                <h3 className="property-title">{fav.propertyTitle}</h3>
                <p className="property-location">
                  <HiOutlineMapPin /> {fav.propertyLocation}
                </p>
                <div className="property-meta">
                  {fav.bedrooms > 0 && <span>{fav.bedrooms} beds</span>}
                  {fav.bathrooms > 0 && <span>{fav.bathrooms} baths</span>}
                  {fav.area > 0 && <span>{fav.area.toLocaleString()} sqft</span>}
                </div>
                <div className="property-price">
                  {formatPrice(fav.propertyPrice)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
