import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProperties, getFavourites, addFavourite, removeFavourite } from '../api/services';
import toast from 'react-hot-toast';
import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineMapPin,
  HiOutlineBuildingOffice2,
} from 'react-icons/hi2';

const PropertiesPage = () => {
  const queryClient = useQueryClient();

  // TanStack Query – fetch properties
  const {
    data: propertiesData,
    isLoading: loadingProperties,
  } = useQuery({
    queryKey: ['properties'],
    queryFn: getProperties,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // TanStack Query – fetch user's favourites
  const { data: favouritesData } = useQuery({
    queryKey: ['favourites'],
    queryFn: getFavourites,
    staleTime: 1000 * 60,
  });

  // Add to favourites mutation
  const addMutation = useMutation({
    mutationFn: addFavourite,
    onSuccess: (data) => {
      toast.success(data.message || 'Added to favourites!');
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || 'Failed to add favourite'
      );
    },
  });

  // Remove from favourites mutation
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

  const properties = propertiesData?.data || [];
  const favourites = favouritesData?.data || [];

  // Check if a property is already favourited
  const getFavouriteId = (propertyId) => {
    const fav = favourites.find((f) => f.propertyId === propertyId);
    return fav ? fav.id : null;
  };

  const handleToggleFavourite = (property) => {
    const existingFavId = getFavouriteId(property.id);
    if (existingFavId) {
      removeMutation.mutate(existingFavId);
    } else {
      addMutation.mutate({
        propertyId: property.id,
        propertyTitle: property.title,
        propertyType: property.type,
        propertyPrice: property.price,
        propertyLocation: property.location,
        propertyImage: property.image,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        area: property.area,
      });
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const isMutating = addMutation.isPending || removeMutation.isPending;

  return (
    <div className="properties-page">
      <div className="page-header">
        <div>
          <h1>
            <HiOutlineBuildingOffice2 /> Property Listings
          </h1>
          <p>
            Browse available properties and add them to your favourites
          </p>
        </div>
        <div className="fav-count-badge" id="fav-counter">
          <HiHeart /> {favourites.length} Favourited
        </div>
      </div>

      {loadingProperties ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading properties...</p>
        </div>
      ) : (
        <div className="properties-grid" id="properties-list">
          {properties.map((property) => {
            const favId = getFavouriteId(property.id);
            const isFavourited = !!favId;
            return (
              <div
                className={`property-card ${isFavourited ? 'is-favourited' : ''}`}
                key={property.id}
                id={`property-${property.id}`}
              >
                <div className="property-card-image">
                  <img
                    src={property.image}
                    alt={property.title}
                    loading="lazy"
                  />
                  <span className="property-type-badge">{property.type}</span>
                  <button
                    className={`btn-fav-toggle ${isFavourited ? 'active' : ''}`}
                    onClick={() => handleToggleFavourite(property)}
                    disabled={isMutating}
                    title={
                      isFavourited
                        ? 'Remove from favourites'
                        : 'Add to favourites'
                    }
                    id={`btn-fav-${property.id}`}
                  >
                    {isFavourited ? <HiHeart /> : <HiOutlineHeart />}
                  </button>
                </div>
                <div className="property-card-body">
                  <h3 className="property-title">{property.title}</h3>
                  <p className="property-location">
                    <HiOutlineMapPin /> {property.location}
                  </p>
                  <p className="property-description">{property.description}</p>
                  <div className="property-meta">
                    {property.bedrooms > 0 && (
                      <span>{property.bedrooms} beds</span>
                    )}
                    {property.bathrooms > 0 && (
                      <span>{property.bathrooms} baths</span>
                    )}
                    {property.area > 0 && (
                      <span>{property.area.toLocaleString()} sqft</span>
                    )}
                  </div>
                  <div className="property-card-footer">
                    <div className="property-price">
                      {formatPrice(property.price)}
                    </div>
                    <button
                      className={`btn ${isFavourited ? 'btn-danger-outline' : 'btn-primary'} btn-sm`}
                      onClick={() => handleToggleFavourite(property)}
                      disabled={isMutating}
                      id={`btn-toggle-${property.id}`}
                    >
                      {isFavourited ? 'Remove' : '♥ Like'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PropertiesPage;
