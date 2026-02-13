import React, { Component } from 'react';
import { ScreenContainer, SkeletonContainer } from '../../components/atoms/index';
import {
  ImageBackground,
  SectionList,
  StyleSheet,
  View,
} from 'react-native';
import styles from './styles';
import { ItemCard, SearchBar } from '../../components/molecules/index';
import { STRINGS } from '../../constants';
import { SCREEN } from '../../constants';
import { connect } from 'react-redux';
import { makeUsersRequest } from '../../redux/users/users.action';
import { toggleFavourite } from '../../redux/users/users.reducer';
import { debounce } from '../../utils/debounce';

class FavouritesScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mergedData: [],
      searchQuery: '',
    };
    this.debouncedSearch = debounce(
      text => this.setState({ searchQuery: text }),
      300,
    );
  }

  componentDidMount() {
    this.props.makeUsersRequest();
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      prevProps.favourites !== this.props.favourites ||
      prevProps.users !== this.props.users ||
      prevState.searchQuery !== this.state.searchQuery
    ) {
      this.formatData();
    }
  }

  formatData = () => {
    const favouriteUsers = (this.props.users || []).filter(u =>
      this.props.favourites?.includes(u?.id),
    );
    const filtered = this.state.searchQuery
      ? favouriteUsers.filter(
        u =>
          [u?.first_name, u?.last_name]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(this.state.searchQuery.toLowerCase()),
      )
      : favouriteUsers;

    const updatedData = [];
    for (let i = 0; i < filtered.length; i += 3) {
      const chunk = filtered.slice(i, i + 3);
      if (chunk.length > 0) {
        updatedData.push({
          main: chunk[0],
          data:
            chunk.length > 1
              ? [
                {
                  left: chunk[1],
                  right: chunk[2] || null,
                },
              ]
              : [],
        });
      }
    }
    this.setState({ mergedData: updatedData });
  };

  onToggleFavourite = id => {
    this.props.toggleFavourite(id);
  };

  render() {
    return (
      <ScreenContainer>
        <View style={styles.root}>
          {!!this.props.users?.[0]?.avatar && (
            <ImageBackground
              source={{ uri: this.props.users[0]?.avatar }}
              blurRadius={8}
              style={StyleSheet.absoluteFill}>
              <View style={styles.overlay} />
            </ImageBackground>
          )}
          <View style={styles.listContent}>
            <SearchBar
              onSearch={this.debouncedSearch}
              placeholder={STRINGS.SEARCH_PLACEHOLDER}
            />
            <SectionList
              sections={this.state.mergedData}
              showsVerticalScrollIndicator={false}

              keyExtractor={(item, index) =>
                `${item?.left?.id || ''}-${item?.right?.id || ''}-${index}`
              }
              renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                  <ItemCard
                    containerStyles={{ width: SCREEN.WIDTH / 2 - 30 }}
                    user={item.left}
                    isFavourite={this.props.favourites?.includes(item.left?.id)}
                    onToggleFavourite={() =>
                      this.onToggleFavourite(item.left?.id)
                    }
                  />

                  {item.right && (
                    <ItemCard
                      containerStyles={{ width: SCREEN.WIDTH / 2 - 30 }}
                      user={item.right}
                      isFavourite={this.props.favourites?.includes(
                        item.right?.id,
                      )}
                      onToggleFavourite={() =>
                        this.onToggleFavourite(item.right?.id)
                      }
                    />
                  )}
                </View>
              )}
              renderSectionHeader={({ section: { main } }) => (
                <ItemCard
                  user={main}
                  isFavourite={this.props.favourites?.includes(main?.id)}
                  onToggleFavourite={() => this.onToggleFavourite(main?.id)}
                />
              )}
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }
}

const mapStateToProps = state => ({
  favourites: state.users.favourites,
  users: state.users.users,
});

export default connect(mapStateToProps, {
  makeUsersRequest,
  toggleFavourite,
})(FavouritesScreen);
