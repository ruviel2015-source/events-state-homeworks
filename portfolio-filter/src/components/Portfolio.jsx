import { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import projects from '../data/projects';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: 'All',
    };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  getFilters() {
    return ['All', 'Websites', 'Flayers', 'Business Cards'];
  }

  getFilteredProjects() {
    const { selected } = this.state;
    if (selected === 'All') return projects;
    return projects.filter((p) => p.category === selected);
  }

  render() {
    return (
      <div className="portfolio">
        <Toolbar
          filters={this.getFilters()}
          selected={this.state.selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={this.getFilteredProjects()} />
      </div>
    );
  }
}

export default Portfolio;
